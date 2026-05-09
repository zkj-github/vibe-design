import type { RefSelectProps } from 'antd';
import { Select as AntdSelect, Input, Checkbox } from 'antd';
import React, { useCallback, useMemo, useState } from 'react';
import type { SelectProps } from './types';
import { isArray, isEmpty, isFunction, isNil, isObject, isString } from 'lodash-es';
import { getFieldValue } from './util';
import { ReactComponent as SearchSvg } from '../../svg/search.svg';
import { useControllableValue } from 'ahooks';
import { useStyles } from './style';
// import { ReactComponent as DirectionDown } from '../../svg/direction-down.svg';

const Select = React.forwardRef<RefSelectProps, SelectProps>((props, ref) => {
  const {
    searchPlaceholder = '请输入',
    showSearch,
    options: originalOptions = [],
    fieldNames,
    classNames,
    popupRender,
    onOpenChange,
    onChange,
    mode,
    loading,
    notFoundContent,
    ...selectProps
  } = props;

  // 状态管理
  const [searchValue, setSearchValue] = useState('');
  const [value, setValue] = useControllableValue(props);
  // 处理搜索输入变化
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchValue(value);
      // 调用外部搜索回调
      if (isObject(showSearch) && showSearch?.onSearch) showSearch?.onSearch(value);
    },
    [showSearch],
  );

  // 过滤选项的逻辑
  const filteredOptions = useMemo(() => {
    if (!searchValue?.trim() || loading) {
      return originalOptions;
    }
    const searchTerm = searchValue.toLowerCase().trim();

    // 优先级1: 用户自定义过滤函数
    if (isObject(showSearch) && isFunction(showSearch.filterOption)) {
      // @ts-ignore
      return originalOptions.filter((option) => showSearch.filterOption(searchTerm, option));
    }

    // 优先级2: 确定要用于搜索的字段列表
    let filterFields: string[] = [];
    if (isObject(showSearch)) {
      if (isString(showSearch.optionFilterProp)) {
        filterFields = [showSearch.optionFilterProp];
      } else if (isArray(showSearch.optionFilterProp)) {
        filterFields = [...showSearch.optionFilterProp];
      }
    }
    // 优先级3: 默认使用 fieldNames.label 或 'label'
    if (filterFields.length === 0) {
      filterFields = [fieldNames?.label || 'label'];
    }
    // 统一的过滤逻辑：检查任一字段匹配即可
    return originalOptions.filter((option) => {
      return filterFields.some((field) => {
        const fieldValue = getFieldValue(option, field);
        return String(fieldValue || '')
          .toLowerCase()
          .includes(searchTerm);
      });
    });
  }, [fieldNames?.label, originalOptions, searchValue, showSearch, loading]);

  // 处理选择变化
  const handleChange = (value: any, option: any) => {
    setSearchValue('');
    setValue(value);
    if (onChange) {
      onChange(value, option);
    }
  };

  // 下拉框关闭时清空搜索条件
  const handleOpenChange = (open: boolean) => {
    if (onOpenChange) {
      onOpenChange(open);
    }
    if (!open) {
      // 下拉框关闭时清空搜索条件
      setSearchValue('');
    }
  };

  // 重写搜索功能
  const customPopupRender = useCallback(
    (menu: React.ReactElement) => {
      // 用户自定义 popupRender
      if (popupRender) return popupRender(menu);
      // 用户自定义 notFoundContent
      const currentMenu = () => {
        if ((isEmpty(filteredOptions) || isNil(filteredOptions)) && notFoundContent) {
          return (notFoundContent as React.ReactElement) || menu;
        }
        return menu;
      };

      const needSearch = !!showSearch;
      return needSearch ? (
        <React.Fragment>
          <Input
            style={{ padding: '6px 10px', width: '100%' }}
            variant="underlined"
            prefix={<SearchSvg />}
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={handleSearchChange}
            onKeyDown={(e) => {
              e.stopPropagation();
              // 回车键确认搜索
              if (e.key === 'Enter') {
                e.preventDefault();
              }
            }}
            onClear={() => {
              setSearchValue('');
            }}
            allowClear
          />
          {currentMenu()}
        </React.Fragment>
      ) : (
        currentMenu()
      );
    },
    [
      handleSearchChange,
      popupRender,
      searchPlaceholder,
      searchValue,
      showSearch,
      filteredOptions,
      notFoundContent,
    ],
  );

  // 重写多选功能
  const optionRender: SelectProps['optionRender'] = (option) => {
    if (mode === 'multiple') {
      const multipleValues: SelectProps['value'] = value || [];
      const check = multipleValues?.find(
        (val: string | number | null | undefined | { label: string; value: string }) => {
          if (isObject(val)) return val?.value === option.data.value;
          return val === option.data.value;
        },
      );
      return (
        <div>
          <Checkbox checked={check} style={{ marginRight: 4 }} /> {option.data.label}
        </div>
      );
    }
    return option.data.label;
  };
  const { styles } = useStyles();
  return (
    <AntdSelect
      ref={ref}
      options={filteredOptions}
      optionRender={optionRender}
      popupRender={customPopupRender}
      onOpenChange={handleOpenChange}
      onChange={handleChange}
      fieldNames={fieldNames}
      mode={mode}
      value={value}
      loading={loading}
      variant="filled"
      // suffixIcon={<DirectionDown />}
      classNames={{
        ...(styles as SelectProps['classNames']),
        ...classNames,
      }}
      {...selectProps}
      showSearch={false}
    />
  );
});

export default Select;

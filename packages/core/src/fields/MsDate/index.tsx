import { DatePicker } from '@vibe-design/react';
import { forwardRef, useMemo } from 'react';

import { FORMATE_TYPE, formateTime } from '../../components/MsField/tools/formateDate';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';

import type { MsDateProps, MsDateRef } from './types';
import { useFieldPopupContainer } from '@vibe-design/react-pro/hooks';
import { useLocale } from '@vibe-design/react-pro/locale';

const MsDate = forwardRef((props: MsDateProps, ref: MsDateRef) => {
  const { fieldProps = {} } = props;
  const { getPopupContainer } = useFieldPopupContainer();
  const { currentLocale } = useLocale('MsField');

  // 只读模式的时间格式化类型
  const formate = useMemo(() => {
    if (fieldProps?.format) return fieldProps?.format;

    const innerFormatType = {
      ...FORMATE_TYPE,
      week: currentLocale.week,
      month: currentLocale.month,
      quarter: currentLocale.quarter,
      year: currentLocale.year,
    };

    if ('showTime' in fieldProps && fieldProps.showTime) {
      return innerFormatType.dateTime;
    } else {
      return innerFormatType[fieldProps.picker ?? 'date'];
    }
  }, [fieldProps, currentLocale]);

  const editDom = (
    <DatePicker ref={ref} allowClear getPopupContainer={getPopupContainer} {...fieldProps} />
  );

  const readDom = formateTime(fieldProps?.value, formate);

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(MsDate);

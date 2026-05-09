import MentionsRef from './mentions';
export type { MentionProps, MentionsProps } from 'antd';
import { Mentions as AMentions } from 'antd';

const Mentions = MentionsRef as typeof MentionsRef & {
  getMentions: typeof AMentions.getMentions;
  Option: typeof AMentions.Option;
};

Mentions.getMentions = AMentions.getMentions;
Mentions.Option = AMentions.Option;

export default Mentions;

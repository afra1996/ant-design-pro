import { Skeleton } from 'antd';

//React.FC 是 React 中的一个 TypeScript 类型别名，全称是 React.FunctionComponent。它用于定义函数式组件的类型。
// 组件会自动拥有children属性，组件的返回值类型会被自动推断为ReactElement或null
const Loading: React.FC = () => (
  <Skeleton style={{ margin: '24px 40px', height: '60vh' }} active />
);

export default Loading;

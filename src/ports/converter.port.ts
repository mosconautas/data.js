export type Converter<Input, Output = unknown> = (data: Input) => Output | Promise<Output>;
export type Selector<T, R = unknown> = Converter<T, R>;

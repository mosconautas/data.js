export interface IViewModel<Input, Output = any> extends IViewModelJsonConverter<Input, Output> {}

export interface IViewModelJsonConverter<Input, Output> {
    toJSON(data: Input, context?: object): Promise<Output>;
}

export interface IViewModel<Input, Output = any> extends IViewModelJsonConverter<Input, Output> {}

export interface IViewModelJsonConverter<Input, Output> {
	toJSON(object: Input, context?: object): Output;
}

export interface IDataTransferObject<Input, Output> extends IDataTransferObjectConverter<Input, Output> {}

export interface IDataTransferObjectConverter<Input, Output> {
	toDataTransferObject(data: Input, context?: object): Output;
}

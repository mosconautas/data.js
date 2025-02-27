export interface IDto<Input, Output> extends IDataTransferObject<Input, Output> {}
export interface IDataTransferObject<Input, Output> extends IDataTransferObjectConverter<Input, Output> {}

export interface IDataTransferObjectConverter<Input, Output> {
    toDataTransferObject(data: Input, context?: object): Promise<Output>;
}

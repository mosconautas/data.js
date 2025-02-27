export interface IDto<Input, Output> extends IDtoConverter<Input, Output> {}

export interface IDtoConverter<Input, Output> {
    toDto(data: Input, context?: object): Promise<Output>;
}

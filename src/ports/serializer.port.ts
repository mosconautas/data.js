export interface ISerializer<T, S = string> extends ISerializerConverter<T, S>, IDeserializerConverter<T, S> {}

export interface ISerializerConverter<T, S = string> {
    serialize(value: T, context?: object): S | Promise<S>;
}

export interface IDeserializerConverter<T, S = string> {
    deserialize(value: S, context?: object): T | Promise<T>;
}

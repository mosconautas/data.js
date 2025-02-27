export type MapperFn<T extends object, S extends object = any> = (data: T | S, context?: object) => Promise<S | T>;

export interface IMapper<T extends object, S extends object = any, J = any>
    extends IMapperInitialize<J>, IMapperJSONConverter<T, S>, IMapperEntityConverter<T, S> {}

export interface IMapperInitialize<T> {
    initialize(params: T): void | Promise<void>;
}

export interface IMapperJSONConverter<T extends object, S extends object> {
    toJSON(entity: T, context?: object): S | Promise<S>;
}

export interface IMapperEntityConverter<T extends object, S extends object> {
    toEntity(schema: S, context?: object): T | Promise<T>;
}

export interface IMapperWrapper<T extends object, S extends object> {
    /** @description Convert the identifier to the database format */
    wrapIdentifier(identifier: string): string;

    /** @description Convert the identifier to the application format */
    unwrapIdentifier(identifier: string): string;
}

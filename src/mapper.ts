export interface IMapper<T extends object, S extends object = any>
	extends IMapperJSONConverter<T, S>,
		IMapperEntityConverter<T, S> {}

export interface IMapperJSONConverter<T extends object, S extends object> {
	toJSON(entity: T): S | Promise<S>;
}

export interface IMapperEntityConverter<T extends object, S extends object> {
	toEntity(source: S): T | Promise<T>;
}

export interface IMapperWrapper<T extends object, S extends object> {
	/** @description Convert the identifier to the database format */
	wrapIdentifier<K = keyof S>(identifier: keyof T): K;
	/** @description Convert the identifier to the application format */
	unwrapIdentifier<K = keyof T>(identifier: keyof S): K;
}

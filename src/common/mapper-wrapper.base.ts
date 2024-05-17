import type { INamingConverter } from "@mosconautas/text";
import type { IMapperWrapper } from "../mapper";

export abstract class MapperWrapperBase<Entity extends object, Schema extends object>
	implements IMapperWrapper<Entity, Schema>
{
	constructor(protected readonly _namingConverter: INamingConverter) {}

	public wrapIdentifier<K = keyof Schema>(entity: keyof Entity): K {
		return this._namingConverter.convert(entity as string) as K;
	}

	public unwrapIdentifier<K = keyof Entity>(identifier: keyof Schema): K {
		throw new Error("Method not implemented.");
	}
}

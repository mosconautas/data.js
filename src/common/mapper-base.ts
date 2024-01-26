import type { IMapper } from "../mapper";
import { MapperWrapperBase } from "./mapper-wrapper-base";

export abstract class MapperBase<T extends object, S extends object>
	extends MapperWrapperBase<T, S>
	implements IMapper<T, S>
{
	public abstract toJSON(entity: T): S | Promise<S>;
	public abstract toEntity(json: S): T | Promise<T>;
}

import { MapperWrapper } from "./mapper.wrapper";
import type { IMapper } from "./ports";

export abstract class MapperBase<T extends object, S extends object, J = any>
    extends MapperWrapper<T, S>
    implements IMapper<T, S, J>
{
    public async initialize(params: J): Promise<void> {}

    public abstract toJSON(entity: T, context?: object): S | Promise<S>;
    public abstract toEntity(schema: S, context?: object): T | Promise<T>;
}

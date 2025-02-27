import type { INamingConverter } from "@mosconautas/text";
import type { IMapperWrapper } from "../mapper";

export abstract class MapperWrapperBase<T extends object, S extends object> implements IMapperWrapper<T, S> {
    constructor(protected readonly _namingConverter: INamingConverter) {}

    public wrapIdentifier(key: string): string {
        return key
            .toString()
            .split(".")
            .map((key) => this._namingConverter.convert(key as string))
            .join(".");
    }

    public unwrapIdentifier(identifier: string): string {
        throw new Error("Method not implemented.");
    }
}

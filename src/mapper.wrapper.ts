import { INamingConverter } from "@mosconautas/text";
import { IMapperWrapper } from "./ports";

export abstract class MapperWrapper<T extends object, S extends object> implements IMapperWrapper<T, S> {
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

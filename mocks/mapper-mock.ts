import { JestMock } from "@mosconautas/test";
import type { IMapperEntityConverter, IMapperJSONConverter } from "../src";

export class MapperConverterJsonMock<T extends object, S extends object = T>
    extends JestMock
    implements IMapperJSONConverter<T, S>
{
    public get toJSON() {
        return this.that;
    }
}

export class MapperConverterEntityMock<T extends object, S extends object = T>
    extends JestMock
    implements IMapperEntityConverter<T, S>
{
    public get toEntity() {
        return this.that;
    }
}

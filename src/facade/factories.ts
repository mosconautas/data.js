import { DomainException } from "@mosconautas/error";
import { INamingConverter } from "@mosconautas/text";
import { AbstractConstructor } from "@mosconautas/types";
import { MapperBase } from "../common";
import { IDataTransferObject } from "../data-transfer-object";
import { IViewModel } from "../viewmodel";

export function makeMapper<T extends object = any, S extends object = any>(
    namingConverter: INamingConverter,
    MapperBaseClass?: AbstractConstructor<MapperBase<T, S>>,
) {
    if (MapperBaseClass && !MapperBase.prototype.isPrototypeOf(MapperBaseClass.prototype)) {
        throw new DomainException("data/make-mapper", "");
    }

    MapperBaseClass ??= MapperBase;

    class Mapper extends MapperBaseClass {
        public readonly _namingConverter = namingConverter;

        public toJSON(entity: T): S | Promise<S> {
            return entity as any;
        }

        public toEntity(schema: S): T | Promise<T> {
            return schema as any;
        }
    }

    return new Mapper();
}

export function makeViewModel<T extends object = any, S extends object = any>() {
    class ViewModel implements IViewModel<T, S> {
        public toJSON(entity: T): Promise<S> {
            return entity as any;
        }
    }

    return new ViewModel();
}

export function makeDataTransferObject<T extends object = any, S extends object = any>() {
    class DataTransferObject implements IDataTransferObject<T, S> {
        public toDataTransferObject(data: T, context?: object): Promise<S> {
            return data as any;
        }
    }

    return new DataTransferObject();
}

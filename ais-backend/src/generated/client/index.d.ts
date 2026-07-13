
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Fakultas
 * 
 */
export type Fakultas = $Result.DefaultSelection<Prisma.$FakultasPayload>
/**
 * Model ProgramStudi
 * 
 */
export type ProgramStudi = $Result.DefaultSelection<Prisma.$ProgramStudiPayload>
/**
 * Model Dosen
 * 
 */
export type Dosen = $Result.DefaultSelection<Prisma.$DosenPayload>
/**
 * Model Mahasiswa
 * 
 */
export type Mahasiswa = $Result.DefaultSelection<Prisma.$MahasiswaPayload>
/**
 * Model MataKuliah
 * 
 */
export type MataKuliah = $Result.DefaultSelection<Prisma.$MataKuliahPayload>
/**
 * Model PrasyaratMataKuliah
 * 
 */
export type PrasyaratMataKuliah = $Result.DefaultSelection<Prisma.$PrasyaratMataKuliahPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const StatusMhs: {
  AKTIF: 'AKTIF',
  CUTI: 'CUTI',
  LULUS: 'LULUS',
  DROP_OUT: 'DROP_OUT',
  MUTASI: 'MUTASI'
};

export type StatusMhs = (typeof StatusMhs)[keyof typeof StatusMhs]

}

export type StatusMhs = $Enums.StatusMhs

export const StatusMhs: typeof $Enums.StatusMhs

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Fakultas
 * const fakultas = await prisma.fakultas.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Fakultas
   * const fakultas = await prisma.fakultas.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.fakultas`: Exposes CRUD operations for the **Fakultas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fakultas
    * const fakultas = await prisma.fakultas.findMany()
    * ```
    */
  get fakultas(): Prisma.FakultasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.programStudi`: Exposes CRUD operations for the **ProgramStudi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProgramStudis
    * const programStudis = await prisma.programStudi.findMany()
    * ```
    */
  get programStudi(): Prisma.ProgramStudiDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dosen`: Exposes CRUD operations for the **Dosen** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Dosens
    * const dosens = await prisma.dosen.findMany()
    * ```
    */
  get dosen(): Prisma.DosenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mahasiswa`: Exposes CRUD operations for the **Mahasiswa** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Mahasiswas
    * const mahasiswas = await prisma.mahasiswa.findMany()
    * ```
    */
  get mahasiswa(): Prisma.MahasiswaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mataKuliah`: Exposes CRUD operations for the **MataKuliah** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MataKuliahs
    * const mataKuliahs = await prisma.mataKuliah.findMany()
    * ```
    */
  get mataKuliah(): Prisma.MataKuliahDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.prasyaratMataKuliah`: Exposes CRUD operations for the **PrasyaratMataKuliah** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PrasyaratMataKuliahs
    * const prasyaratMataKuliahs = await prisma.prasyaratMataKuliah.findMany()
    * ```
    */
  get prasyaratMataKuliah(): Prisma.PrasyaratMataKuliahDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Fakultas: 'Fakultas',
    ProgramStudi: 'ProgramStudi',
    Dosen: 'Dosen',
    Mahasiswa: 'Mahasiswa',
    MataKuliah: 'MataKuliah',
    PrasyaratMataKuliah: 'PrasyaratMataKuliah'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "fakultas" | "programStudi" | "dosen" | "mahasiswa" | "mataKuliah" | "prasyaratMataKuliah"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Fakultas: {
        payload: Prisma.$FakultasPayload<ExtArgs>
        fields: Prisma.FakultasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FakultasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FakultasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          findFirst: {
            args: Prisma.FakultasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FakultasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          findMany: {
            args: Prisma.FakultasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>[]
          }
          create: {
            args: Prisma.FakultasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          createMany: {
            args: Prisma.FakultasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FakultasCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>[]
          }
          delete: {
            args: Prisma.FakultasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          update: {
            args: Prisma.FakultasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          deleteMany: {
            args: Prisma.FakultasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FakultasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FakultasUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>[]
          }
          upsert: {
            args: Prisma.FakultasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FakultasPayload>
          }
          aggregate: {
            args: Prisma.FakultasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFakultas>
          }
          groupBy: {
            args: Prisma.FakultasGroupByArgs<ExtArgs>
            result: $Utils.Optional<FakultasGroupByOutputType>[]
          }
          count: {
            args: Prisma.FakultasCountArgs<ExtArgs>
            result: $Utils.Optional<FakultasCountAggregateOutputType> | number
          }
        }
      }
      ProgramStudi: {
        payload: Prisma.$ProgramStudiPayload<ExtArgs>
        fields: Prisma.ProgramStudiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProgramStudiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProgramStudiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          findFirst: {
            args: Prisma.ProgramStudiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProgramStudiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          findMany: {
            args: Prisma.ProgramStudiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>[]
          }
          create: {
            args: Prisma.ProgramStudiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          createMany: {
            args: Prisma.ProgramStudiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProgramStudiCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>[]
          }
          delete: {
            args: Prisma.ProgramStudiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          update: {
            args: Prisma.ProgramStudiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          deleteMany: {
            args: Prisma.ProgramStudiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProgramStudiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProgramStudiUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>[]
          }
          upsert: {
            args: Prisma.ProgramStudiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramStudiPayload>
          }
          aggregate: {
            args: Prisma.ProgramStudiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgramStudi>
          }
          groupBy: {
            args: Prisma.ProgramStudiGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProgramStudiGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProgramStudiCountArgs<ExtArgs>
            result: $Utils.Optional<ProgramStudiCountAggregateOutputType> | number
          }
        }
      }
      Dosen: {
        payload: Prisma.$DosenPayload<ExtArgs>
        fields: Prisma.DosenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DosenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DosenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          findFirst: {
            args: Prisma.DosenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DosenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          findMany: {
            args: Prisma.DosenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>[]
          }
          create: {
            args: Prisma.DosenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          createMany: {
            args: Prisma.DosenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DosenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>[]
          }
          delete: {
            args: Prisma.DosenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          update: {
            args: Prisma.DosenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          deleteMany: {
            args: Prisma.DosenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DosenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DosenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>[]
          }
          upsert: {
            args: Prisma.DosenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DosenPayload>
          }
          aggregate: {
            args: Prisma.DosenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDosen>
          }
          groupBy: {
            args: Prisma.DosenGroupByArgs<ExtArgs>
            result: $Utils.Optional<DosenGroupByOutputType>[]
          }
          count: {
            args: Prisma.DosenCountArgs<ExtArgs>
            result: $Utils.Optional<DosenCountAggregateOutputType> | number
          }
        }
      }
      Mahasiswa: {
        payload: Prisma.$MahasiswaPayload<ExtArgs>
        fields: Prisma.MahasiswaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MahasiswaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MahasiswaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          findFirst: {
            args: Prisma.MahasiswaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MahasiswaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          findMany: {
            args: Prisma.MahasiswaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>[]
          }
          create: {
            args: Prisma.MahasiswaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          createMany: {
            args: Prisma.MahasiswaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MahasiswaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>[]
          }
          delete: {
            args: Prisma.MahasiswaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          update: {
            args: Prisma.MahasiswaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          deleteMany: {
            args: Prisma.MahasiswaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MahasiswaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MahasiswaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>[]
          }
          upsert: {
            args: Prisma.MahasiswaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MahasiswaPayload>
          }
          aggregate: {
            args: Prisma.MahasiswaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMahasiswa>
          }
          groupBy: {
            args: Prisma.MahasiswaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MahasiswaGroupByOutputType>[]
          }
          count: {
            args: Prisma.MahasiswaCountArgs<ExtArgs>
            result: $Utils.Optional<MahasiswaCountAggregateOutputType> | number
          }
        }
      }
      MataKuliah: {
        payload: Prisma.$MataKuliahPayload<ExtArgs>
        fields: Prisma.MataKuliahFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MataKuliahFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MataKuliahFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          findFirst: {
            args: Prisma.MataKuliahFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MataKuliahFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          findMany: {
            args: Prisma.MataKuliahFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>[]
          }
          create: {
            args: Prisma.MataKuliahCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          createMany: {
            args: Prisma.MataKuliahCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MataKuliahCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>[]
          }
          delete: {
            args: Prisma.MataKuliahDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          update: {
            args: Prisma.MataKuliahUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          deleteMany: {
            args: Prisma.MataKuliahDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MataKuliahUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MataKuliahUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>[]
          }
          upsert: {
            args: Prisma.MataKuliahUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MataKuliahPayload>
          }
          aggregate: {
            args: Prisma.MataKuliahAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMataKuliah>
          }
          groupBy: {
            args: Prisma.MataKuliahGroupByArgs<ExtArgs>
            result: $Utils.Optional<MataKuliahGroupByOutputType>[]
          }
          count: {
            args: Prisma.MataKuliahCountArgs<ExtArgs>
            result: $Utils.Optional<MataKuliahCountAggregateOutputType> | number
          }
        }
      }
      PrasyaratMataKuliah: {
        payload: Prisma.$PrasyaratMataKuliahPayload<ExtArgs>
        fields: Prisma.PrasyaratMataKuliahFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PrasyaratMataKuliahFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PrasyaratMataKuliahFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          findFirst: {
            args: Prisma.PrasyaratMataKuliahFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PrasyaratMataKuliahFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          findMany: {
            args: Prisma.PrasyaratMataKuliahFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>[]
          }
          create: {
            args: Prisma.PrasyaratMataKuliahCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          createMany: {
            args: Prisma.PrasyaratMataKuliahCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PrasyaratMataKuliahCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>[]
          }
          delete: {
            args: Prisma.PrasyaratMataKuliahDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          update: {
            args: Prisma.PrasyaratMataKuliahUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          deleteMany: {
            args: Prisma.PrasyaratMataKuliahDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PrasyaratMataKuliahUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PrasyaratMataKuliahUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>[]
          }
          upsert: {
            args: Prisma.PrasyaratMataKuliahUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PrasyaratMataKuliahPayload>
          }
          aggregate: {
            args: Prisma.PrasyaratMataKuliahAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePrasyaratMataKuliah>
          }
          groupBy: {
            args: Prisma.PrasyaratMataKuliahGroupByArgs<ExtArgs>
            result: $Utils.Optional<PrasyaratMataKuliahGroupByOutputType>[]
          }
          count: {
            args: Prisma.PrasyaratMataKuliahCountArgs<ExtArgs>
            result: $Utils.Optional<PrasyaratMataKuliahCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    fakultas?: FakultasOmit
    programStudi?: ProgramStudiOmit
    dosen?: DosenOmit
    mahasiswa?: MahasiswaOmit
    mataKuliah?: MataKuliahOmit
    prasyaratMataKuliah?: PrasyaratMataKuliahOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type FakultasCountOutputType
   */

  export type FakultasCountOutputType = {
    programStudi: number
  }

  export type FakultasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | FakultasCountOutputTypeCountProgramStudiArgs
  }

  // Custom InputTypes
  /**
   * FakultasCountOutputType without action
   */
  export type FakultasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FakultasCountOutputType
     */
    select?: FakultasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FakultasCountOutputType without action
   */
  export type FakultasCountOutputTypeCountProgramStudiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramStudiWhereInput
  }


  /**
   * Count Type ProgramStudiCountOutputType
   */

  export type ProgramStudiCountOutputType = {
    mahasiswa: number
    mataKuliah: number
    dosen: number
  }

  export type ProgramStudiCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mahasiswa?: boolean | ProgramStudiCountOutputTypeCountMahasiswaArgs
    mataKuliah?: boolean | ProgramStudiCountOutputTypeCountMataKuliahArgs
    dosen?: boolean | ProgramStudiCountOutputTypeCountDosenArgs
  }

  // Custom InputTypes
  /**
   * ProgramStudiCountOutputType without action
   */
  export type ProgramStudiCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudiCountOutputType
     */
    select?: ProgramStudiCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProgramStudiCountOutputType without action
   */
  export type ProgramStudiCountOutputTypeCountMahasiswaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MahasiswaWhereInput
  }

  /**
   * ProgramStudiCountOutputType without action
   */
  export type ProgramStudiCountOutputTypeCountMataKuliahArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MataKuliahWhereInput
  }

  /**
   * ProgramStudiCountOutputType without action
   */
  export type ProgramStudiCountOutputTypeCountDosenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DosenWhereInput
  }


  /**
   * Count Type DosenCountOutputType
   */

  export type DosenCountOutputType = {
    mahasiswaWali: number
  }

  export type DosenCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mahasiswaWali?: boolean | DosenCountOutputTypeCountMahasiswaWaliArgs
  }

  // Custom InputTypes
  /**
   * DosenCountOutputType without action
   */
  export type DosenCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DosenCountOutputType
     */
    select?: DosenCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DosenCountOutputType without action
   */
  export type DosenCountOutputTypeCountMahasiswaWaliArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MahasiswaWhereInput
  }


  /**
   * Count Type MataKuliahCountOutputType
   */

  export type MataKuliahCountOutputType = {
    prasyaratUntuk: number
    prasyaratDari: number
  }

  export type MataKuliahCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    prasyaratUntuk?: boolean | MataKuliahCountOutputTypeCountPrasyaratUntukArgs
    prasyaratDari?: boolean | MataKuliahCountOutputTypeCountPrasyaratDariArgs
  }

  // Custom InputTypes
  /**
   * MataKuliahCountOutputType without action
   */
  export type MataKuliahCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliahCountOutputType
     */
    select?: MataKuliahCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MataKuliahCountOutputType without action
   */
  export type MataKuliahCountOutputTypeCountPrasyaratUntukArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrasyaratMataKuliahWhereInput
  }

  /**
   * MataKuliahCountOutputType without action
   */
  export type MataKuliahCountOutputTypeCountPrasyaratDariArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrasyaratMataKuliahWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Fakultas
   */

  export type AggregateFakultas = {
    _count: FakultasCountAggregateOutputType | null
    _min: FakultasMinAggregateOutputType | null
    _max: FakultasMaxAggregateOutputType | null
  }

  export type FakultasMinAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FakultasMaxAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FakultasCountAggregateOutputType = {
    id: number
    kode: number
    nama: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FakultasMinAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FakultasMaxAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FakultasCountAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FakultasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fakultas to aggregate.
     */
    where?: FakultasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakultas to fetch.
     */
    orderBy?: FakultasOrderByWithRelationInput | FakultasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FakultasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakultas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakultas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fakultas
    **/
    _count?: true | FakultasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FakultasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FakultasMaxAggregateInputType
  }

  export type GetFakultasAggregateType<T extends FakultasAggregateArgs> = {
        [P in keyof T & keyof AggregateFakultas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFakultas[P]>
      : GetScalarType<T[P], AggregateFakultas[P]>
  }




  export type FakultasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FakultasWhereInput
    orderBy?: FakultasOrderByWithAggregationInput | FakultasOrderByWithAggregationInput[]
    by: FakultasScalarFieldEnum[] | FakultasScalarFieldEnum
    having?: FakultasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FakultasCountAggregateInputType | true
    _min?: FakultasMinAggregateInputType
    _max?: FakultasMaxAggregateInputType
  }

  export type FakultasGroupByOutputType = {
    id: string
    kode: string
    nama: string
    createdAt: Date
    updatedAt: Date
    _count: FakultasCountAggregateOutputType | null
    _min: FakultasMinAggregateOutputType | null
    _max: FakultasMaxAggregateOutputType | null
  }

  type GetFakultasGroupByPayload<T extends FakultasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FakultasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FakultasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FakultasGroupByOutputType[P]>
            : GetScalarType<T[P], FakultasGroupByOutputType[P]>
        }
      >
    >


  export type FakultasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | Fakultas$programStudiArgs<ExtArgs>
    _count?: boolean | FakultasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fakultas"]>

  export type FakultasSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fakultas"]>

  export type FakultasSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fakultas"]>

  export type FakultasSelectScalar = {
    id?: boolean
    kode?: boolean
    nama?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FakultasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kode" | "nama" | "createdAt" | "updatedAt", ExtArgs["result"]["fakultas"]>
  export type FakultasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | Fakultas$programStudiArgs<ExtArgs>
    _count?: boolean | FakultasCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FakultasIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type FakultasIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FakultasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fakultas"
    objects: {
      programStudi: Prisma.$ProgramStudiPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kode: string
      nama: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["fakultas"]>
    composites: {}
  }

  type FakultasGetPayload<S extends boolean | null | undefined | FakultasDefaultArgs> = $Result.GetResult<Prisma.$FakultasPayload, S>

  type FakultasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FakultasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FakultasCountAggregateInputType | true
    }

  export interface FakultasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fakultas'], meta: { name: 'Fakultas' } }
    /**
     * Find zero or one Fakultas that matches the filter.
     * @param {FakultasFindUniqueArgs} args - Arguments to find a Fakultas
     * @example
     * // Get one Fakultas
     * const fakultas = await prisma.fakultas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FakultasFindUniqueArgs>(args: SelectSubset<T, FakultasFindUniqueArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Fakultas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FakultasFindUniqueOrThrowArgs} args - Arguments to find a Fakultas
     * @example
     * // Get one Fakultas
     * const fakultas = await prisma.fakultas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FakultasFindUniqueOrThrowArgs>(args: SelectSubset<T, FakultasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fakultas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasFindFirstArgs} args - Arguments to find a Fakultas
     * @example
     * // Get one Fakultas
     * const fakultas = await prisma.fakultas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FakultasFindFirstArgs>(args?: SelectSubset<T, FakultasFindFirstArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fakultas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasFindFirstOrThrowArgs} args - Arguments to find a Fakultas
     * @example
     * // Get one Fakultas
     * const fakultas = await prisma.fakultas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FakultasFindFirstOrThrowArgs>(args?: SelectSubset<T, FakultasFindFirstOrThrowArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fakultas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fakultas
     * const fakultas = await prisma.fakultas.findMany()
     * 
     * // Get first 10 Fakultas
     * const fakultas = await prisma.fakultas.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fakultasWithIdOnly = await prisma.fakultas.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FakultasFindManyArgs>(args?: SelectSubset<T, FakultasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Fakultas.
     * @param {FakultasCreateArgs} args - Arguments to create a Fakultas.
     * @example
     * // Create one Fakultas
     * const Fakultas = await prisma.fakultas.create({
     *   data: {
     *     // ... data to create a Fakultas
     *   }
     * })
     * 
     */
    create<T extends FakultasCreateArgs>(args: SelectSubset<T, FakultasCreateArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fakultas.
     * @param {FakultasCreateManyArgs} args - Arguments to create many Fakultas.
     * @example
     * // Create many Fakultas
     * const fakultas = await prisma.fakultas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FakultasCreateManyArgs>(args?: SelectSubset<T, FakultasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fakultas and returns the data saved in the database.
     * @param {FakultasCreateManyAndReturnArgs} args - Arguments to create many Fakultas.
     * @example
     * // Create many Fakultas
     * const fakultas = await prisma.fakultas.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fakultas and only return the `id`
     * const fakultasWithIdOnly = await prisma.fakultas.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FakultasCreateManyAndReturnArgs>(args?: SelectSubset<T, FakultasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Fakultas.
     * @param {FakultasDeleteArgs} args - Arguments to delete one Fakultas.
     * @example
     * // Delete one Fakultas
     * const Fakultas = await prisma.fakultas.delete({
     *   where: {
     *     // ... filter to delete one Fakultas
     *   }
     * })
     * 
     */
    delete<T extends FakultasDeleteArgs>(args: SelectSubset<T, FakultasDeleteArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Fakultas.
     * @param {FakultasUpdateArgs} args - Arguments to update one Fakultas.
     * @example
     * // Update one Fakultas
     * const fakultas = await prisma.fakultas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FakultasUpdateArgs>(args: SelectSubset<T, FakultasUpdateArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fakultas.
     * @param {FakultasDeleteManyArgs} args - Arguments to filter Fakultas to delete.
     * @example
     * // Delete a few Fakultas
     * const { count } = await prisma.fakultas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FakultasDeleteManyArgs>(args?: SelectSubset<T, FakultasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fakultas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fakultas
     * const fakultas = await prisma.fakultas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FakultasUpdateManyArgs>(args: SelectSubset<T, FakultasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fakultas and returns the data updated in the database.
     * @param {FakultasUpdateManyAndReturnArgs} args - Arguments to update many Fakultas.
     * @example
     * // Update many Fakultas
     * const fakultas = await prisma.fakultas.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Fakultas and only return the `id`
     * const fakultasWithIdOnly = await prisma.fakultas.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FakultasUpdateManyAndReturnArgs>(args: SelectSubset<T, FakultasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Fakultas.
     * @param {FakultasUpsertArgs} args - Arguments to update or create a Fakultas.
     * @example
     * // Update or create a Fakultas
     * const fakultas = await prisma.fakultas.upsert({
     *   create: {
     *     // ... data to create a Fakultas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fakultas we want to update
     *   }
     * })
     */
    upsert<T extends FakultasUpsertArgs>(args: SelectSubset<T, FakultasUpsertArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fakultas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasCountArgs} args - Arguments to filter Fakultas to count.
     * @example
     * // Count the number of Fakultas
     * const count = await prisma.fakultas.count({
     *   where: {
     *     // ... the filter for the Fakultas we want to count
     *   }
     * })
    **/
    count<T extends FakultasCountArgs>(
      args?: Subset<T, FakultasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FakultasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fakultas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FakultasAggregateArgs>(args: Subset<T, FakultasAggregateArgs>): Prisma.PrismaPromise<GetFakultasAggregateType<T>>

    /**
     * Group by Fakultas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FakultasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FakultasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FakultasGroupByArgs['orderBy'] }
        : { orderBy?: FakultasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FakultasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFakultasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fakultas model
   */
  readonly fields: FakultasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fakultas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FakultasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programStudi<T extends Fakultas$programStudiArgs<ExtArgs> = {}>(args?: Subset<T, Fakultas$programStudiArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Fakultas model
   */
  interface FakultasFieldRefs {
    readonly id: FieldRef<"Fakultas", 'String'>
    readonly kode: FieldRef<"Fakultas", 'String'>
    readonly nama: FieldRef<"Fakultas", 'String'>
    readonly createdAt: FieldRef<"Fakultas", 'DateTime'>
    readonly updatedAt: FieldRef<"Fakultas", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Fakultas findUnique
   */
  export type FakultasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter, which Fakultas to fetch.
     */
    where: FakultasWhereUniqueInput
  }

  /**
   * Fakultas findUniqueOrThrow
   */
  export type FakultasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter, which Fakultas to fetch.
     */
    where: FakultasWhereUniqueInput
  }

  /**
   * Fakultas findFirst
   */
  export type FakultasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter, which Fakultas to fetch.
     */
    where?: FakultasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakultas to fetch.
     */
    orderBy?: FakultasOrderByWithRelationInput | FakultasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fakultas.
     */
    cursor?: FakultasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakultas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakultas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fakultas.
     */
    distinct?: FakultasScalarFieldEnum | FakultasScalarFieldEnum[]
  }

  /**
   * Fakultas findFirstOrThrow
   */
  export type FakultasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter, which Fakultas to fetch.
     */
    where?: FakultasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakultas to fetch.
     */
    orderBy?: FakultasOrderByWithRelationInput | FakultasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fakultas.
     */
    cursor?: FakultasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakultas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakultas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fakultas.
     */
    distinct?: FakultasScalarFieldEnum | FakultasScalarFieldEnum[]
  }

  /**
   * Fakultas findMany
   */
  export type FakultasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter, which Fakultas to fetch.
     */
    where?: FakultasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fakultas to fetch.
     */
    orderBy?: FakultasOrderByWithRelationInput | FakultasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fakultas.
     */
    cursor?: FakultasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fakultas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fakultas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fakultas.
     */
    distinct?: FakultasScalarFieldEnum | FakultasScalarFieldEnum[]
  }

  /**
   * Fakultas create
   */
  export type FakultasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * The data needed to create a Fakultas.
     */
    data: XOR<FakultasCreateInput, FakultasUncheckedCreateInput>
  }

  /**
   * Fakultas createMany
   */
  export type FakultasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fakultas.
     */
    data: FakultasCreateManyInput | FakultasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fakultas createManyAndReturn
   */
  export type FakultasCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * The data used to create many Fakultas.
     */
    data: FakultasCreateManyInput | FakultasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fakultas update
   */
  export type FakultasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * The data needed to update a Fakultas.
     */
    data: XOR<FakultasUpdateInput, FakultasUncheckedUpdateInput>
    /**
     * Choose, which Fakultas to update.
     */
    where: FakultasWhereUniqueInput
  }

  /**
   * Fakultas updateMany
   */
  export type FakultasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fakultas.
     */
    data: XOR<FakultasUpdateManyMutationInput, FakultasUncheckedUpdateManyInput>
    /**
     * Filter which Fakultas to update
     */
    where?: FakultasWhereInput
    /**
     * Limit how many Fakultas to update.
     */
    limit?: number
  }

  /**
   * Fakultas updateManyAndReturn
   */
  export type FakultasUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * The data used to update Fakultas.
     */
    data: XOR<FakultasUpdateManyMutationInput, FakultasUncheckedUpdateManyInput>
    /**
     * Filter which Fakultas to update
     */
    where?: FakultasWhereInput
    /**
     * Limit how many Fakultas to update.
     */
    limit?: number
  }

  /**
   * Fakultas upsert
   */
  export type FakultasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * The filter to search for the Fakultas to update in case it exists.
     */
    where: FakultasWhereUniqueInput
    /**
     * In case the Fakultas found by the `where` argument doesn't exist, create a new Fakultas with this data.
     */
    create: XOR<FakultasCreateInput, FakultasUncheckedCreateInput>
    /**
     * In case the Fakultas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FakultasUpdateInput, FakultasUncheckedUpdateInput>
  }

  /**
   * Fakultas delete
   */
  export type FakultasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
    /**
     * Filter which Fakultas to delete.
     */
    where: FakultasWhereUniqueInput
  }

  /**
   * Fakultas deleteMany
   */
  export type FakultasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fakultas to delete
     */
    where?: FakultasWhereInput
    /**
     * Limit how many Fakultas to delete.
     */
    limit?: number
  }

  /**
   * Fakultas.programStudi
   */
  export type Fakultas$programStudiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    where?: ProgramStudiWhereInput
    orderBy?: ProgramStudiOrderByWithRelationInput | ProgramStudiOrderByWithRelationInput[]
    cursor?: ProgramStudiWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProgramStudiScalarFieldEnum | ProgramStudiScalarFieldEnum[]
  }

  /**
   * Fakultas without action
   */
  export type FakultasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fakultas
     */
    select?: FakultasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fakultas
     */
    omit?: FakultasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FakultasInclude<ExtArgs> | null
  }


  /**
   * Model ProgramStudi
   */

  export type AggregateProgramStudi = {
    _count: ProgramStudiCountAggregateOutputType | null
    _min: ProgramStudiMinAggregateOutputType | null
    _max: ProgramStudiMaxAggregateOutputType | null
  }

  export type ProgramStudiMinAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    jenjang: string | null
    fakultasId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramStudiMaxAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    jenjang: string | null
    fakultasId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramStudiCountAggregateOutputType = {
    id: number
    kode: number
    nama: number
    jenjang: number
    fakultasId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProgramStudiMinAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    jenjang?: true
    fakultasId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramStudiMaxAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    jenjang?: true
    fakultasId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramStudiCountAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    jenjang?: true
    fakultasId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProgramStudiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProgramStudi to aggregate.
     */
    where?: ProgramStudiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramStudis to fetch.
     */
    orderBy?: ProgramStudiOrderByWithRelationInput | ProgramStudiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProgramStudiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramStudis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramStudis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProgramStudis
    **/
    _count?: true | ProgramStudiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProgramStudiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProgramStudiMaxAggregateInputType
  }

  export type GetProgramStudiAggregateType<T extends ProgramStudiAggregateArgs> = {
        [P in keyof T & keyof AggregateProgramStudi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgramStudi[P]>
      : GetScalarType<T[P], AggregateProgramStudi[P]>
  }




  export type ProgramStudiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramStudiWhereInput
    orderBy?: ProgramStudiOrderByWithAggregationInput | ProgramStudiOrderByWithAggregationInput[]
    by: ProgramStudiScalarFieldEnum[] | ProgramStudiScalarFieldEnum
    having?: ProgramStudiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProgramStudiCountAggregateInputType | true
    _min?: ProgramStudiMinAggregateInputType
    _max?: ProgramStudiMaxAggregateInputType
  }

  export type ProgramStudiGroupByOutputType = {
    id: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt: Date
    updatedAt: Date
    _count: ProgramStudiCountAggregateOutputType | null
    _min: ProgramStudiMinAggregateOutputType | null
    _max: ProgramStudiMaxAggregateOutputType | null
  }

  type GetProgramStudiGroupByPayload<T extends ProgramStudiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProgramStudiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProgramStudiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProgramStudiGroupByOutputType[P]>
            : GetScalarType<T[P], ProgramStudiGroupByOutputType[P]>
        }
      >
    >


  export type ProgramStudiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    jenjang?: boolean
    fakultasId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
    mahasiswa?: boolean | ProgramStudi$mahasiswaArgs<ExtArgs>
    mataKuliah?: boolean | ProgramStudi$mataKuliahArgs<ExtArgs>
    dosen?: boolean | ProgramStudi$dosenArgs<ExtArgs>
    _count?: boolean | ProgramStudiCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programStudi"]>

  export type ProgramStudiSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    jenjang?: boolean
    fakultasId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programStudi"]>

  export type ProgramStudiSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    jenjang?: boolean
    fakultasId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programStudi"]>

  export type ProgramStudiSelectScalar = {
    id?: boolean
    kode?: boolean
    nama?: boolean
    jenjang?: boolean
    fakultasId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProgramStudiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kode" | "nama" | "jenjang" | "fakultasId" | "createdAt" | "updatedAt", ExtArgs["result"]["programStudi"]>
  export type ProgramStudiInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
    mahasiswa?: boolean | ProgramStudi$mahasiswaArgs<ExtArgs>
    mataKuliah?: boolean | ProgramStudi$mataKuliahArgs<ExtArgs>
    dosen?: boolean | ProgramStudi$dosenArgs<ExtArgs>
    _count?: boolean | ProgramStudiCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProgramStudiIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
  }
  export type ProgramStudiIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fakultas?: boolean | FakultasDefaultArgs<ExtArgs>
  }

  export type $ProgramStudiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProgramStudi"
    objects: {
      fakultas: Prisma.$FakultasPayload<ExtArgs>
      mahasiswa: Prisma.$MahasiswaPayload<ExtArgs>[]
      mataKuliah: Prisma.$MataKuliahPayload<ExtArgs>[]
      dosen: Prisma.$DosenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kode: string
      nama: string
      jenjang: string
      fakultasId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["programStudi"]>
    composites: {}
  }

  type ProgramStudiGetPayload<S extends boolean | null | undefined | ProgramStudiDefaultArgs> = $Result.GetResult<Prisma.$ProgramStudiPayload, S>

  type ProgramStudiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProgramStudiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProgramStudiCountAggregateInputType | true
    }

  export interface ProgramStudiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProgramStudi'], meta: { name: 'ProgramStudi' } }
    /**
     * Find zero or one ProgramStudi that matches the filter.
     * @param {ProgramStudiFindUniqueArgs} args - Arguments to find a ProgramStudi
     * @example
     * // Get one ProgramStudi
     * const programStudi = await prisma.programStudi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProgramStudiFindUniqueArgs>(args: SelectSubset<T, ProgramStudiFindUniqueArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProgramStudi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProgramStudiFindUniqueOrThrowArgs} args - Arguments to find a ProgramStudi
     * @example
     * // Get one ProgramStudi
     * const programStudi = await prisma.programStudi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProgramStudiFindUniqueOrThrowArgs>(args: SelectSubset<T, ProgramStudiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProgramStudi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiFindFirstArgs} args - Arguments to find a ProgramStudi
     * @example
     * // Get one ProgramStudi
     * const programStudi = await prisma.programStudi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProgramStudiFindFirstArgs>(args?: SelectSubset<T, ProgramStudiFindFirstArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProgramStudi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiFindFirstOrThrowArgs} args - Arguments to find a ProgramStudi
     * @example
     * // Get one ProgramStudi
     * const programStudi = await prisma.programStudi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProgramStudiFindFirstOrThrowArgs>(args?: SelectSubset<T, ProgramStudiFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProgramStudis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProgramStudis
     * const programStudis = await prisma.programStudi.findMany()
     * 
     * // Get first 10 ProgramStudis
     * const programStudis = await prisma.programStudi.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const programStudiWithIdOnly = await prisma.programStudi.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProgramStudiFindManyArgs>(args?: SelectSubset<T, ProgramStudiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProgramStudi.
     * @param {ProgramStudiCreateArgs} args - Arguments to create a ProgramStudi.
     * @example
     * // Create one ProgramStudi
     * const ProgramStudi = await prisma.programStudi.create({
     *   data: {
     *     // ... data to create a ProgramStudi
     *   }
     * })
     * 
     */
    create<T extends ProgramStudiCreateArgs>(args: SelectSubset<T, ProgramStudiCreateArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProgramStudis.
     * @param {ProgramStudiCreateManyArgs} args - Arguments to create many ProgramStudis.
     * @example
     * // Create many ProgramStudis
     * const programStudi = await prisma.programStudi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProgramStudiCreateManyArgs>(args?: SelectSubset<T, ProgramStudiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProgramStudis and returns the data saved in the database.
     * @param {ProgramStudiCreateManyAndReturnArgs} args - Arguments to create many ProgramStudis.
     * @example
     * // Create many ProgramStudis
     * const programStudi = await prisma.programStudi.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProgramStudis and only return the `id`
     * const programStudiWithIdOnly = await prisma.programStudi.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProgramStudiCreateManyAndReturnArgs>(args?: SelectSubset<T, ProgramStudiCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProgramStudi.
     * @param {ProgramStudiDeleteArgs} args - Arguments to delete one ProgramStudi.
     * @example
     * // Delete one ProgramStudi
     * const ProgramStudi = await prisma.programStudi.delete({
     *   where: {
     *     // ... filter to delete one ProgramStudi
     *   }
     * })
     * 
     */
    delete<T extends ProgramStudiDeleteArgs>(args: SelectSubset<T, ProgramStudiDeleteArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProgramStudi.
     * @param {ProgramStudiUpdateArgs} args - Arguments to update one ProgramStudi.
     * @example
     * // Update one ProgramStudi
     * const programStudi = await prisma.programStudi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProgramStudiUpdateArgs>(args: SelectSubset<T, ProgramStudiUpdateArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProgramStudis.
     * @param {ProgramStudiDeleteManyArgs} args - Arguments to filter ProgramStudis to delete.
     * @example
     * // Delete a few ProgramStudis
     * const { count } = await prisma.programStudi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProgramStudiDeleteManyArgs>(args?: SelectSubset<T, ProgramStudiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProgramStudis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProgramStudis
     * const programStudi = await prisma.programStudi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProgramStudiUpdateManyArgs>(args: SelectSubset<T, ProgramStudiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProgramStudis and returns the data updated in the database.
     * @param {ProgramStudiUpdateManyAndReturnArgs} args - Arguments to update many ProgramStudis.
     * @example
     * // Update many ProgramStudis
     * const programStudi = await prisma.programStudi.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProgramStudis and only return the `id`
     * const programStudiWithIdOnly = await prisma.programStudi.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProgramStudiUpdateManyAndReturnArgs>(args: SelectSubset<T, ProgramStudiUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProgramStudi.
     * @param {ProgramStudiUpsertArgs} args - Arguments to update or create a ProgramStudi.
     * @example
     * // Update or create a ProgramStudi
     * const programStudi = await prisma.programStudi.upsert({
     *   create: {
     *     // ... data to create a ProgramStudi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProgramStudi we want to update
     *   }
     * })
     */
    upsert<T extends ProgramStudiUpsertArgs>(args: SelectSubset<T, ProgramStudiUpsertArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProgramStudis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiCountArgs} args - Arguments to filter ProgramStudis to count.
     * @example
     * // Count the number of ProgramStudis
     * const count = await prisma.programStudi.count({
     *   where: {
     *     // ... the filter for the ProgramStudis we want to count
     *   }
     * })
    **/
    count<T extends ProgramStudiCountArgs>(
      args?: Subset<T, ProgramStudiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProgramStudiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProgramStudi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProgramStudiAggregateArgs>(args: Subset<T, ProgramStudiAggregateArgs>): Prisma.PrismaPromise<GetProgramStudiAggregateType<T>>

    /**
     * Group by ProgramStudi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramStudiGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProgramStudiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProgramStudiGroupByArgs['orderBy'] }
        : { orderBy?: ProgramStudiGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProgramStudiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgramStudiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProgramStudi model
   */
  readonly fields: ProgramStudiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProgramStudi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProgramStudiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fakultas<T extends FakultasDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FakultasDefaultArgs<ExtArgs>>): Prisma__FakultasClient<$Result.GetResult<Prisma.$FakultasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mahasiswa<T extends ProgramStudi$mahasiswaArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudi$mahasiswaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    mataKuliah<T extends ProgramStudi$mataKuliahArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudi$mataKuliahArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    dosen<T extends ProgramStudi$dosenArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudi$dosenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProgramStudi model
   */
  interface ProgramStudiFieldRefs {
    readonly id: FieldRef<"ProgramStudi", 'String'>
    readonly kode: FieldRef<"ProgramStudi", 'String'>
    readonly nama: FieldRef<"ProgramStudi", 'String'>
    readonly jenjang: FieldRef<"ProgramStudi", 'String'>
    readonly fakultasId: FieldRef<"ProgramStudi", 'String'>
    readonly createdAt: FieldRef<"ProgramStudi", 'DateTime'>
    readonly updatedAt: FieldRef<"ProgramStudi", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProgramStudi findUnique
   */
  export type ProgramStudiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter, which ProgramStudi to fetch.
     */
    where: ProgramStudiWhereUniqueInput
  }

  /**
   * ProgramStudi findUniqueOrThrow
   */
  export type ProgramStudiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter, which ProgramStudi to fetch.
     */
    where: ProgramStudiWhereUniqueInput
  }

  /**
   * ProgramStudi findFirst
   */
  export type ProgramStudiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter, which ProgramStudi to fetch.
     */
    where?: ProgramStudiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramStudis to fetch.
     */
    orderBy?: ProgramStudiOrderByWithRelationInput | ProgramStudiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProgramStudis.
     */
    cursor?: ProgramStudiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramStudis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramStudis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProgramStudis.
     */
    distinct?: ProgramStudiScalarFieldEnum | ProgramStudiScalarFieldEnum[]
  }

  /**
   * ProgramStudi findFirstOrThrow
   */
  export type ProgramStudiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter, which ProgramStudi to fetch.
     */
    where?: ProgramStudiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramStudis to fetch.
     */
    orderBy?: ProgramStudiOrderByWithRelationInput | ProgramStudiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProgramStudis.
     */
    cursor?: ProgramStudiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramStudis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramStudis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProgramStudis.
     */
    distinct?: ProgramStudiScalarFieldEnum | ProgramStudiScalarFieldEnum[]
  }

  /**
   * ProgramStudi findMany
   */
  export type ProgramStudiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter, which ProgramStudis to fetch.
     */
    where?: ProgramStudiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramStudis to fetch.
     */
    orderBy?: ProgramStudiOrderByWithRelationInput | ProgramStudiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProgramStudis.
     */
    cursor?: ProgramStudiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramStudis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramStudis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProgramStudis.
     */
    distinct?: ProgramStudiScalarFieldEnum | ProgramStudiScalarFieldEnum[]
  }

  /**
   * ProgramStudi create
   */
  export type ProgramStudiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * The data needed to create a ProgramStudi.
     */
    data: XOR<ProgramStudiCreateInput, ProgramStudiUncheckedCreateInput>
  }

  /**
   * ProgramStudi createMany
   */
  export type ProgramStudiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProgramStudis.
     */
    data: ProgramStudiCreateManyInput | ProgramStudiCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProgramStudi createManyAndReturn
   */
  export type ProgramStudiCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * The data used to create many ProgramStudis.
     */
    data: ProgramStudiCreateManyInput | ProgramStudiCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProgramStudi update
   */
  export type ProgramStudiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * The data needed to update a ProgramStudi.
     */
    data: XOR<ProgramStudiUpdateInput, ProgramStudiUncheckedUpdateInput>
    /**
     * Choose, which ProgramStudi to update.
     */
    where: ProgramStudiWhereUniqueInput
  }

  /**
   * ProgramStudi updateMany
   */
  export type ProgramStudiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProgramStudis.
     */
    data: XOR<ProgramStudiUpdateManyMutationInput, ProgramStudiUncheckedUpdateManyInput>
    /**
     * Filter which ProgramStudis to update
     */
    where?: ProgramStudiWhereInput
    /**
     * Limit how many ProgramStudis to update.
     */
    limit?: number
  }

  /**
   * ProgramStudi updateManyAndReturn
   */
  export type ProgramStudiUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * The data used to update ProgramStudis.
     */
    data: XOR<ProgramStudiUpdateManyMutationInput, ProgramStudiUncheckedUpdateManyInput>
    /**
     * Filter which ProgramStudis to update
     */
    where?: ProgramStudiWhereInput
    /**
     * Limit how many ProgramStudis to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProgramStudi upsert
   */
  export type ProgramStudiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * The filter to search for the ProgramStudi to update in case it exists.
     */
    where: ProgramStudiWhereUniqueInput
    /**
     * In case the ProgramStudi found by the `where` argument doesn't exist, create a new ProgramStudi with this data.
     */
    create: XOR<ProgramStudiCreateInput, ProgramStudiUncheckedCreateInput>
    /**
     * In case the ProgramStudi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProgramStudiUpdateInput, ProgramStudiUncheckedUpdateInput>
  }

  /**
   * ProgramStudi delete
   */
  export type ProgramStudiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
    /**
     * Filter which ProgramStudi to delete.
     */
    where: ProgramStudiWhereUniqueInput
  }

  /**
   * ProgramStudi deleteMany
   */
  export type ProgramStudiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProgramStudis to delete
     */
    where?: ProgramStudiWhereInput
    /**
     * Limit how many ProgramStudis to delete.
     */
    limit?: number
  }

  /**
   * ProgramStudi.mahasiswa
   */
  export type ProgramStudi$mahasiswaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    where?: MahasiswaWhereInput
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    cursor?: MahasiswaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MahasiswaScalarFieldEnum | MahasiswaScalarFieldEnum[]
  }

  /**
   * ProgramStudi.mataKuliah
   */
  export type ProgramStudi$mataKuliahArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    where?: MataKuliahWhereInput
    orderBy?: MataKuliahOrderByWithRelationInput | MataKuliahOrderByWithRelationInput[]
    cursor?: MataKuliahWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MataKuliahScalarFieldEnum | MataKuliahScalarFieldEnum[]
  }

  /**
   * ProgramStudi.dosen
   */
  export type ProgramStudi$dosenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    where?: DosenWhereInput
    orderBy?: DosenOrderByWithRelationInput | DosenOrderByWithRelationInput[]
    cursor?: DosenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DosenScalarFieldEnum | DosenScalarFieldEnum[]
  }

  /**
   * ProgramStudi without action
   */
  export type ProgramStudiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramStudi
     */
    select?: ProgramStudiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramStudi
     */
    omit?: ProgramStudiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProgramStudiInclude<ExtArgs> | null
  }


  /**
   * Model Dosen
   */

  export type AggregateDosen = {
    _count: DosenCountAggregateOutputType | null
    _min: DosenMinAggregateOutputType | null
    _max: DosenMaxAggregateOutputType | null
  }

  export type DosenMinAggregateOutputType = {
    id: string | null
    nidn: string | null
    namaLengkap: string | null
    prodiId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DosenMaxAggregateOutputType = {
    id: string | null
    nidn: string | null
    namaLengkap: string | null
    prodiId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DosenCountAggregateOutputType = {
    id: number
    nidn: number
    namaLengkap: number
    prodiId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DosenMinAggregateInputType = {
    id?: true
    nidn?: true
    namaLengkap?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DosenMaxAggregateInputType = {
    id?: true
    nidn?: true
    namaLengkap?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DosenCountAggregateInputType = {
    id?: true
    nidn?: true
    namaLengkap?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DosenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Dosen to aggregate.
     */
    where?: DosenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dosens to fetch.
     */
    orderBy?: DosenOrderByWithRelationInput | DosenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DosenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dosens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dosens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Dosens
    **/
    _count?: true | DosenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DosenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DosenMaxAggregateInputType
  }

  export type GetDosenAggregateType<T extends DosenAggregateArgs> = {
        [P in keyof T & keyof AggregateDosen]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDosen[P]>
      : GetScalarType<T[P], AggregateDosen[P]>
  }




  export type DosenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DosenWhereInput
    orderBy?: DosenOrderByWithAggregationInput | DosenOrderByWithAggregationInput[]
    by: DosenScalarFieldEnum[] | DosenScalarFieldEnum
    having?: DosenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DosenCountAggregateInputType | true
    _min?: DosenMinAggregateInputType
    _max?: DosenMaxAggregateInputType
  }

  export type DosenGroupByOutputType = {
    id: string
    nidn: string
    namaLengkap: string
    prodiId: string
    createdAt: Date
    updatedAt: Date
    _count: DosenCountAggregateOutputType | null
    _min: DosenMinAggregateOutputType | null
    _max: DosenMaxAggregateOutputType | null
  }

  type GetDosenGroupByPayload<T extends DosenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DosenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DosenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DosenGroupByOutputType[P]>
            : GetScalarType<T[P], DosenGroupByOutputType[P]>
        }
      >
    >


  export type DosenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nidn?: boolean
    namaLengkap?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    mahasiswaWali?: boolean | Dosen$mahasiswaWaliArgs<ExtArgs>
    _count?: boolean | DosenCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dosen"]>

  export type DosenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nidn?: boolean
    namaLengkap?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dosen"]>

  export type DosenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nidn?: boolean
    namaLengkap?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dosen"]>

  export type DosenSelectScalar = {
    id?: boolean
    nidn?: boolean
    namaLengkap?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DosenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nidn" | "namaLengkap" | "prodiId" | "createdAt" | "updatedAt", ExtArgs["result"]["dosen"]>
  export type DosenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    mahasiswaWali?: boolean | Dosen$mahasiswaWaliArgs<ExtArgs>
    _count?: boolean | DosenCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DosenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }
  export type DosenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }

  export type $DosenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Dosen"
    objects: {
      programStudi: Prisma.$ProgramStudiPayload<ExtArgs>
      mahasiswaWali: Prisma.$MahasiswaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nidn: string
      namaLengkap: string
      prodiId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["dosen"]>
    composites: {}
  }

  type DosenGetPayload<S extends boolean | null | undefined | DosenDefaultArgs> = $Result.GetResult<Prisma.$DosenPayload, S>

  type DosenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DosenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DosenCountAggregateInputType | true
    }

  export interface DosenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Dosen'], meta: { name: 'Dosen' } }
    /**
     * Find zero or one Dosen that matches the filter.
     * @param {DosenFindUniqueArgs} args - Arguments to find a Dosen
     * @example
     * // Get one Dosen
     * const dosen = await prisma.dosen.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DosenFindUniqueArgs>(args: SelectSubset<T, DosenFindUniqueArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Dosen that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DosenFindUniqueOrThrowArgs} args - Arguments to find a Dosen
     * @example
     * // Get one Dosen
     * const dosen = await prisma.dosen.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DosenFindUniqueOrThrowArgs>(args: SelectSubset<T, DosenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dosen that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenFindFirstArgs} args - Arguments to find a Dosen
     * @example
     * // Get one Dosen
     * const dosen = await prisma.dosen.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DosenFindFirstArgs>(args?: SelectSubset<T, DosenFindFirstArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dosen that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenFindFirstOrThrowArgs} args - Arguments to find a Dosen
     * @example
     * // Get one Dosen
     * const dosen = await prisma.dosen.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DosenFindFirstOrThrowArgs>(args?: SelectSubset<T, DosenFindFirstOrThrowArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Dosens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Dosens
     * const dosens = await prisma.dosen.findMany()
     * 
     * // Get first 10 Dosens
     * const dosens = await prisma.dosen.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dosenWithIdOnly = await prisma.dosen.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DosenFindManyArgs>(args?: SelectSubset<T, DosenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Dosen.
     * @param {DosenCreateArgs} args - Arguments to create a Dosen.
     * @example
     * // Create one Dosen
     * const Dosen = await prisma.dosen.create({
     *   data: {
     *     // ... data to create a Dosen
     *   }
     * })
     * 
     */
    create<T extends DosenCreateArgs>(args: SelectSubset<T, DosenCreateArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Dosens.
     * @param {DosenCreateManyArgs} args - Arguments to create many Dosens.
     * @example
     * // Create many Dosens
     * const dosen = await prisma.dosen.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DosenCreateManyArgs>(args?: SelectSubset<T, DosenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Dosens and returns the data saved in the database.
     * @param {DosenCreateManyAndReturnArgs} args - Arguments to create many Dosens.
     * @example
     * // Create many Dosens
     * const dosen = await prisma.dosen.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Dosens and only return the `id`
     * const dosenWithIdOnly = await prisma.dosen.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DosenCreateManyAndReturnArgs>(args?: SelectSubset<T, DosenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Dosen.
     * @param {DosenDeleteArgs} args - Arguments to delete one Dosen.
     * @example
     * // Delete one Dosen
     * const Dosen = await prisma.dosen.delete({
     *   where: {
     *     // ... filter to delete one Dosen
     *   }
     * })
     * 
     */
    delete<T extends DosenDeleteArgs>(args: SelectSubset<T, DosenDeleteArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Dosen.
     * @param {DosenUpdateArgs} args - Arguments to update one Dosen.
     * @example
     * // Update one Dosen
     * const dosen = await prisma.dosen.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DosenUpdateArgs>(args: SelectSubset<T, DosenUpdateArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Dosens.
     * @param {DosenDeleteManyArgs} args - Arguments to filter Dosens to delete.
     * @example
     * // Delete a few Dosens
     * const { count } = await prisma.dosen.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DosenDeleteManyArgs>(args?: SelectSubset<T, DosenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Dosens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Dosens
     * const dosen = await prisma.dosen.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DosenUpdateManyArgs>(args: SelectSubset<T, DosenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Dosens and returns the data updated in the database.
     * @param {DosenUpdateManyAndReturnArgs} args - Arguments to update many Dosens.
     * @example
     * // Update many Dosens
     * const dosen = await prisma.dosen.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Dosens and only return the `id`
     * const dosenWithIdOnly = await prisma.dosen.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DosenUpdateManyAndReturnArgs>(args: SelectSubset<T, DosenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Dosen.
     * @param {DosenUpsertArgs} args - Arguments to update or create a Dosen.
     * @example
     * // Update or create a Dosen
     * const dosen = await prisma.dosen.upsert({
     *   create: {
     *     // ... data to create a Dosen
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Dosen we want to update
     *   }
     * })
     */
    upsert<T extends DosenUpsertArgs>(args: SelectSubset<T, DosenUpsertArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Dosens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenCountArgs} args - Arguments to filter Dosens to count.
     * @example
     * // Count the number of Dosens
     * const count = await prisma.dosen.count({
     *   where: {
     *     // ... the filter for the Dosens we want to count
     *   }
     * })
    **/
    count<T extends DosenCountArgs>(
      args?: Subset<T, DosenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DosenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Dosen.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DosenAggregateArgs>(args: Subset<T, DosenAggregateArgs>): Prisma.PrismaPromise<GetDosenAggregateType<T>>

    /**
     * Group by Dosen.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DosenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DosenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DosenGroupByArgs['orderBy'] }
        : { orderBy?: DosenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DosenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDosenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Dosen model
   */
  readonly fields: DosenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Dosen.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DosenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programStudi<T extends ProgramStudiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudiDefaultArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mahasiswaWali<T extends Dosen$mahasiswaWaliArgs<ExtArgs> = {}>(args?: Subset<T, Dosen$mahasiswaWaliArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Dosen model
   */
  interface DosenFieldRefs {
    readonly id: FieldRef<"Dosen", 'String'>
    readonly nidn: FieldRef<"Dosen", 'String'>
    readonly namaLengkap: FieldRef<"Dosen", 'String'>
    readonly prodiId: FieldRef<"Dosen", 'String'>
    readonly createdAt: FieldRef<"Dosen", 'DateTime'>
    readonly updatedAt: FieldRef<"Dosen", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Dosen findUnique
   */
  export type DosenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter, which Dosen to fetch.
     */
    where: DosenWhereUniqueInput
  }

  /**
   * Dosen findUniqueOrThrow
   */
  export type DosenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter, which Dosen to fetch.
     */
    where: DosenWhereUniqueInput
  }

  /**
   * Dosen findFirst
   */
  export type DosenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter, which Dosen to fetch.
     */
    where?: DosenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dosens to fetch.
     */
    orderBy?: DosenOrderByWithRelationInput | DosenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Dosens.
     */
    cursor?: DosenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dosens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dosens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dosens.
     */
    distinct?: DosenScalarFieldEnum | DosenScalarFieldEnum[]
  }

  /**
   * Dosen findFirstOrThrow
   */
  export type DosenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter, which Dosen to fetch.
     */
    where?: DosenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dosens to fetch.
     */
    orderBy?: DosenOrderByWithRelationInput | DosenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Dosens.
     */
    cursor?: DosenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dosens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dosens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dosens.
     */
    distinct?: DosenScalarFieldEnum | DosenScalarFieldEnum[]
  }

  /**
   * Dosen findMany
   */
  export type DosenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter, which Dosens to fetch.
     */
    where?: DosenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Dosens to fetch.
     */
    orderBy?: DosenOrderByWithRelationInput | DosenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Dosens.
     */
    cursor?: DosenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Dosens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Dosens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Dosens.
     */
    distinct?: DosenScalarFieldEnum | DosenScalarFieldEnum[]
  }

  /**
   * Dosen create
   */
  export type DosenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * The data needed to create a Dosen.
     */
    data: XOR<DosenCreateInput, DosenUncheckedCreateInput>
  }

  /**
   * Dosen createMany
   */
  export type DosenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Dosens.
     */
    data: DosenCreateManyInput | DosenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Dosen createManyAndReturn
   */
  export type DosenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * The data used to create many Dosens.
     */
    data: DosenCreateManyInput | DosenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dosen update
   */
  export type DosenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * The data needed to update a Dosen.
     */
    data: XOR<DosenUpdateInput, DosenUncheckedUpdateInput>
    /**
     * Choose, which Dosen to update.
     */
    where: DosenWhereUniqueInput
  }

  /**
   * Dosen updateMany
   */
  export type DosenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Dosens.
     */
    data: XOR<DosenUpdateManyMutationInput, DosenUncheckedUpdateManyInput>
    /**
     * Filter which Dosens to update
     */
    where?: DosenWhereInput
    /**
     * Limit how many Dosens to update.
     */
    limit?: number
  }

  /**
   * Dosen updateManyAndReturn
   */
  export type DosenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * The data used to update Dosens.
     */
    data: XOR<DosenUpdateManyMutationInput, DosenUncheckedUpdateManyInput>
    /**
     * Filter which Dosens to update
     */
    where?: DosenWhereInput
    /**
     * Limit how many Dosens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dosen upsert
   */
  export type DosenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * The filter to search for the Dosen to update in case it exists.
     */
    where: DosenWhereUniqueInput
    /**
     * In case the Dosen found by the `where` argument doesn't exist, create a new Dosen with this data.
     */
    create: XOR<DosenCreateInput, DosenUncheckedCreateInput>
    /**
     * In case the Dosen was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DosenUpdateInput, DosenUncheckedUpdateInput>
  }

  /**
   * Dosen delete
   */
  export type DosenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    /**
     * Filter which Dosen to delete.
     */
    where: DosenWhereUniqueInput
  }

  /**
   * Dosen deleteMany
   */
  export type DosenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Dosens to delete
     */
    where?: DosenWhereInput
    /**
     * Limit how many Dosens to delete.
     */
    limit?: number
  }

  /**
   * Dosen.mahasiswaWali
   */
  export type Dosen$mahasiswaWaliArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    where?: MahasiswaWhereInput
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    cursor?: MahasiswaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MahasiswaScalarFieldEnum | MahasiswaScalarFieldEnum[]
  }

  /**
   * Dosen without action
   */
  export type DosenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
  }


  /**
   * Model Mahasiswa
   */

  export type AggregateMahasiswa = {
    _count: MahasiswaCountAggregateOutputType | null
    _avg: MahasiswaAvgAggregateOutputType | null
    _sum: MahasiswaSumAggregateOutputType | null
    _min: MahasiswaMinAggregateOutputType | null
    _max: MahasiswaMaxAggregateOutputType | null
  }

  export type MahasiswaAvgAggregateOutputType = {
    angkatan: number | null
  }

  export type MahasiswaSumAggregateOutputType = {
    angkatan: number | null
  }

  export type MahasiswaMinAggregateOutputType = {
    id: string | null
    nim: string | null
    namaLengkap: string | null
    angkatan: number | null
    status: $Enums.StatusMhs | null
    prodiId: string | null
    dosenWaliId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MahasiswaMaxAggregateOutputType = {
    id: string | null
    nim: string | null
    namaLengkap: string | null
    angkatan: number | null
    status: $Enums.StatusMhs | null
    prodiId: string | null
    dosenWaliId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MahasiswaCountAggregateOutputType = {
    id: number
    nim: number
    namaLengkap: number
    angkatan: number
    status: number
    prodiId: number
    dosenWaliId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MahasiswaAvgAggregateInputType = {
    angkatan?: true
  }

  export type MahasiswaSumAggregateInputType = {
    angkatan?: true
  }

  export type MahasiswaMinAggregateInputType = {
    id?: true
    nim?: true
    namaLengkap?: true
    angkatan?: true
    status?: true
    prodiId?: true
    dosenWaliId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MahasiswaMaxAggregateInputType = {
    id?: true
    nim?: true
    namaLengkap?: true
    angkatan?: true
    status?: true
    prodiId?: true
    dosenWaliId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MahasiswaCountAggregateInputType = {
    id?: true
    nim?: true
    namaLengkap?: true
    angkatan?: true
    status?: true
    prodiId?: true
    dosenWaliId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MahasiswaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mahasiswa to aggregate.
     */
    where?: MahasiswaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mahasiswas to fetch.
     */
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MahasiswaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mahasiswas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mahasiswas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Mahasiswas
    **/
    _count?: true | MahasiswaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MahasiswaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MahasiswaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MahasiswaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MahasiswaMaxAggregateInputType
  }

  export type GetMahasiswaAggregateType<T extends MahasiswaAggregateArgs> = {
        [P in keyof T & keyof AggregateMahasiswa]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMahasiswa[P]>
      : GetScalarType<T[P], AggregateMahasiswa[P]>
  }




  export type MahasiswaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MahasiswaWhereInput
    orderBy?: MahasiswaOrderByWithAggregationInput | MahasiswaOrderByWithAggregationInput[]
    by: MahasiswaScalarFieldEnum[] | MahasiswaScalarFieldEnum
    having?: MahasiswaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MahasiswaCountAggregateInputType | true
    _avg?: MahasiswaAvgAggregateInputType
    _sum?: MahasiswaSumAggregateInputType
    _min?: MahasiswaMinAggregateInputType
    _max?: MahasiswaMaxAggregateInputType
  }

  export type MahasiswaGroupByOutputType = {
    id: string
    nim: string
    namaLengkap: string
    angkatan: number
    status: $Enums.StatusMhs
    prodiId: string
    dosenWaliId: string | null
    createdAt: Date
    updatedAt: Date
    _count: MahasiswaCountAggregateOutputType | null
    _avg: MahasiswaAvgAggregateOutputType | null
    _sum: MahasiswaSumAggregateOutputType | null
    _min: MahasiswaMinAggregateOutputType | null
    _max: MahasiswaMaxAggregateOutputType | null
  }

  type GetMahasiswaGroupByPayload<T extends MahasiswaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MahasiswaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MahasiswaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MahasiswaGroupByOutputType[P]>
            : GetScalarType<T[P], MahasiswaGroupByOutputType[P]>
        }
      >
    >


  export type MahasiswaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nim?: boolean
    namaLengkap?: boolean
    angkatan?: boolean
    status?: boolean
    prodiId?: boolean
    dosenWaliId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }, ExtArgs["result"]["mahasiswa"]>

  export type MahasiswaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nim?: boolean
    namaLengkap?: boolean
    angkatan?: boolean
    status?: boolean
    prodiId?: boolean
    dosenWaliId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }, ExtArgs["result"]["mahasiswa"]>

  export type MahasiswaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nim?: boolean
    namaLengkap?: boolean
    angkatan?: boolean
    status?: boolean
    prodiId?: boolean
    dosenWaliId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }, ExtArgs["result"]["mahasiswa"]>

  export type MahasiswaSelectScalar = {
    id?: boolean
    nim?: boolean
    namaLengkap?: boolean
    angkatan?: boolean
    status?: boolean
    prodiId?: boolean
    dosenWaliId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MahasiswaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nim" | "namaLengkap" | "angkatan" | "status" | "prodiId" | "dosenWaliId" | "createdAt" | "updatedAt", ExtArgs["result"]["mahasiswa"]>
  export type MahasiswaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }
  export type MahasiswaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }
  export type MahasiswaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    dosenWali?: boolean | Mahasiswa$dosenWaliArgs<ExtArgs>
  }

  export type $MahasiswaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Mahasiswa"
    objects: {
      programStudi: Prisma.$ProgramStudiPayload<ExtArgs>
      dosenWali: Prisma.$DosenPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nim: string
      namaLengkap: string
      angkatan: number
      status: $Enums.StatusMhs
      prodiId: string
      dosenWaliId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mahasiswa"]>
    composites: {}
  }

  type MahasiswaGetPayload<S extends boolean | null | undefined | MahasiswaDefaultArgs> = $Result.GetResult<Prisma.$MahasiswaPayload, S>

  type MahasiswaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MahasiswaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MahasiswaCountAggregateInputType | true
    }

  export interface MahasiswaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Mahasiswa'], meta: { name: 'Mahasiswa' } }
    /**
     * Find zero or one Mahasiswa that matches the filter.
     * @param {MahasiswaFindUniqueArgs} args - Arguments to find a Mahasiswa
     * @example
     * // Get one Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MahasiswaFindUniqueArgs>(args: SelectSubset<T, MahasiswaFindUniqueArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Mahasiswa that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MahasiswaFindUniqueOrThrowArgs} args - Arguments to find a Mahasiswa
     * @example
     * // Get one Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MahasiswaFindUniqueOrThrowArgs>(args: SelectSubset<T, MahasiswaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mahasiswa that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaFindFirstArgs} args - Arguments to find a Mahasiswa
     * @example
     * // Get one Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MahasiswaFindFirstArgs>(args?: SelectSubset<T, MahasiswaFindFirstArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mahasiswa that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaFindFirstOrThrowArgs} args - Arguments to find a Mahasiswa
     * @example
     * // Get one Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MahasiswaFindFirstOrThrowArgs>(args?: SelectSubset<T, MahasiswaFindFirstOrThrowArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Mahasiswas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Mahasiswas
     * const mahasiswas = await prisma.mahasiswa.findMany()
     * 
     * // Get first 10 Mahasiswas
     * const mahasiswas = await prisma.mahasiswa.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mahasiswaWithIdOnly = await prisma.mahasiswa.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MahasiswaFindManyArgs>(args?: SelectSubset<T, MahasiswaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Mahasiswa.
     * @param {MahasiswaCreateArgs} args - Arguments to create a Mahasiswa.
     * @example
     * // Create one Mahasiswa
     * const Mahasiswa = await prisma.mahasiswa.create({
     *   data: {
     *     // ... data to create a Mahasiswa
     *   }
     * })
     * 
     */
    create<T extends MahasiswaCreateArgs>(args: SelectSubset<T, MahasiswaCreateArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Mahasiswas.
     * @param {MahasiswaCreateManyArgs} args - Arguments to create many Mahasiswas.
     * @example
     * // Create many Mahasiswas
     * const mahasiswa = await prisma.mahasiswa.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MahasiswaCreateManyArgs>(args?: SelectSubset<T, MahasiswaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Mahasiswas and returns the data saved in the database.
     * @param {MahasiswaCreateManyAndReturnArgs} args - Arguments to create many Mahasiswas.
     * @example
     * // Create many Mahasiswas
     * const mahasiswa = await prisma.mahasiswa.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Mahasiswas and only return the `id`
     * const mahasiswaWithIdOnly = await prisma.mahasiswa.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MahasiswaCreateManyAndReturnArgs>(args?: SelectSubset<T, MahasiswaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Mahasiswa.
     * @param {MahasiswaDeleteArgs} args - Arguments to delete one Mahasiswa.
     * @example
     * // Delete one Mahasiswa
     * const Mahasiswa = await prisma.mahasiswa.delete({
     *   where: {
     *     // ... filter to delete one Mahasiswa
     *   }
     * })
     * 
     */
    delete<T extends MahasiswaDeleteArgs>(args: SelectSubset<T, MahasiswaDeleteArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Mahasiswa.
     * @param {MahasiswaUpdateArgs} args - Arguments to update one Mahasiswa.
     * @example
     * // Update one Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MahasiswaUpdateArgs>(args: SelectSubset<T, MahasiswaUpdateArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Mahasiswas.
     * @param {MahasiswaDeleteManyArgs} args - Arguments to filter Mahasiswas to delete.
     * @example
     * // Delete a few Mahasiswas
     * const { count } = await prisma.mahasiswa.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MahasiswaDeleteManyArgs>(args?: SelectSubset<T, MahasiswaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mahasiswas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Mahasiswas
     * const mahasiswa = await prisma.mahasiswa.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MahasiswaUpdateManyArgs>(args: SelectSubset<T, MahasiswaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mahasiswas and returns the data updated in the database.
     * @param {MahasiswaUpdateManyAndReturnArgs} args - Arguments to update many Mahasiswas.
     * @example
     * // Update many Mahasiswas
     * const mahasiswa = await prisma.mahasiswa.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Mahasiswas and only return the `id`
     * const mahasiswaWithIdOnly = await prisma.mahasiswa.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MahasiswaUpdateManyAndReturnArgs>(args: SelectSubset<T, MahasiswaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Mahasiswa.
     * @param {MahasiswaUpsertArgs} args - Arguments to update or create a Mahasiswa.
     * @example
     * // Update or create a Mahasiswa
     * const mahasiswa = await prisma.mahasiswa.upsert({
     *   create: {
     *     // ... data to create a Mahasiswa
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Mahasiswa we want to update
     *   }
     * })
     */
    upsert<T extends MahasiswaUpsertArgs>(args: SelectSubset<T, MahasiswaUpsertArgs<ExtArgs>>): Prisma__MahasiswaClient<$Result.GetResult<Prisma.$MahasiswaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Mahasiswas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaCountArgs} args - Arguments to filter Mahasiswas to count.
     * @example
     * // Count the number of Mahasiswas
     * const count = await prisma.mahasiswa.count({
     *   where: {
     *     // ... the filter for the Mahasiswas we want to count
     *   }
     * })
    **/
    count<T extends MahasiswaCountArgs>(
      args?: Subset<T, MahasiswaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MahasiswaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Mahasiswa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MahasiswaAggregateArgs>(args: Subset<T, MahasiswaAggregateArgs>): Prisma.PrismaPromise<GetMahasiswaAggregateType<T>>

    /**
     * Group by Mahasiswa.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MahasiswaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MahasiswaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MahasiswaGroupByArgs['orderBy'] }
        : { orderBy?: MahasiswaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MahasiswaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMahasiswaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Mahasiswa model
   */
  readonly fields: MahasiswaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Mahasiswa.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MahasiswaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programStudi<T extends ProgramStudiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudiDefaultArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    dosenWali<T extends Mahasiswa$dosenWaliArgs<ExtArgs> = {}>(args?: Subset<T, Mahasiswa$dosenWaliArgs<ExtArgs>>): Prisma__DosenClient<$Result.GetResult<Prisma.$DosenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Mahasiswa model
   */
  interface MahasiswaFieldRefs {
    readonly id: FieldRef<"Mahasiswa", 'String'>
    readonly nim: FieldRef<"Mahasiswa", 'String'>
    readonly namaLengkap: FieldRef<"Mahasiswa", 'String'>
    readonly angkatan: FieldRef<"Mahasiswa", 'Int'>
    readonly status: FieldRef<"Mahasiswa", 'StatusMhs'>
    readonly prodiId: FieldRef<"Mahasiswa", 'String'>
    readonly dosenWaliId: FieldRef<"Mahasiswa", 'String'>
    readonly createdAt: FieldRef<"Mahasiswa", 'DateTime'>
    readonly updatedAt: FieldRef<"Mahasiswa", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Mahasiswa findUnique
   */
  export type MahasiswaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter, which Mahasiswa to fetch.
     */
    where: MahasiswaWhereUniqueInput
  }

  /**
   * Mahasiswa findUniqueOrThrow
   */
  export type MahasiswaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter, which Mahasiswa to fetch.
     */
    where: MahasiswaWhereUniqueInput
  }

  /**
   * Mahasiswa findFirst
   */
  export type MahasiswaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter, which Mahasiswa to fetch.
     */
    where?: MahasiswaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mahasiswas to fetch.
     */
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mahasiswas.
     */
    cursor?: MahasiswaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mahasiswas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mahasiswas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mahasiswas.
     */
    distinct?: MahasiswaScalarFieldEnum | MahasiswaScalarFieldEnum[]
  }

  /**
   * Mahasiswa findFirstOrThrow
   */
  export type MahasiswaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter, which Mahasiswa to fetch.
     */
    where?: MahasiswaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mahasiswas to fetch.
     */
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mahasiswas.
     */
    cursor?: MahasiswaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mahasiswas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mahasiswas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mahasiswas.
     */
    distinct?: MahasiswaScalarFieldEnum | MahasiswaScalarFieldEnum[]
  }

  /**
   * Mahasiswa findMany
   */
  export type MahasiswaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter, which Mahasiswas to fetch.
     */
    where?: MahasiswaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mahasiswas to fetch.
     */
    orderBy?: MahasiswaOrderByWithRelationInput | MahasiswaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Mahasiswas.
     */
    cursor?: MahasiswaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mahasiswas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mahasiswas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mahasiswas.
     */
    distinct?: MahasiswaScalarFieldEnum | MahasiswaScalarFieldEnum[]
  }

  /**
   * Mahasiswa create
   */
  export type MahasiswaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * The data needed to create a Mahasiswa.
     */
    data: XOR<MahasiswaCreateInput, MahasiswaUncheckedCreateInput>
  }

  /**
   * Mahasiswa createMany
   */
  export type MahasiswaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Mahasiswas.
     */
    data: MahasiswaCreateManyInput | MahasiswaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mahasiswa createManyAndReturn
   */
  export type MahasiswaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * The data used to create many Mahasiswas.
     */
    data: MahasiswaCreateManyInput | MahasiswaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Mahasiswa update
   */
  export type MahasiswaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * The data needed to update a Mahasiswa.
     */
    data: XOR<MahasiswaUpdateInput, MahasiswaUncheckedUpdateInput>
    /**
     * Choose, which Mahasiswa to update.
     */
    where: MahasiswaWhereUniqueInput
  }

  /**
   * Mahasiswa updateMany
   */
  export type MahasiswaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Mahasiswas.
     */
    data: XOR<MahasiswaUpdateManyMutationInput, MahasiswaUncheckedUpdateManyInput>
    /**
     * Filter which Mahasiswas to update
     */
    where?: MahasiswaWhereInput
    /**
     * Limit how many Mahasiswas to update.
     */
    limit?: number
  }

  /**
   * Mahasiswa updateManyAndReturn
   */
  export type MahasiswaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * The data used to update Mahasiswas.
     */
    data: XOR<MahasiswaUpdateManyMutationInput, MahasiswaUncheckedUpdateManyInput>
    /**
     * Filter which Mahasiswas to update
     */
    where?: MahasiswaWhereInput
    /**
     * Limit how many Mahasiswas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Mahasiswa upsert
   */
  export type MahasiswaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * The filter to search for the Mahasiswa to update in case it exists.
     */
    where: MahasiswaWhereUniqueInput
    /**
     * In case the Mahasiswa found by the `where` argument doesn't exist, create a new Mahasiswa with this data.
     */
    create: XOR<MahasiswaCreateInput, MahasiswaUncheckedCreateInput>
    /**
     * In case the Mahasiswa was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MahasiswaUpdateInput, MahasiswaUncheckedUpdateInput>
  }

  /**
   * Mahasiswa delete
   */
  export type MahasiswaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
    /**
     * Filter which Mahasiswa to delete.
     */
    where: MahasiswaWhereUniqueInput
  }

  /**
   * Mahasiswa deleteMany
   */
  export type MahasiswaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mahasiswas to delete
     */
    where?: MahasiswaWhereInput
    /**
     * Limit how many Mahasiswas to delete.
     */
    limit?: number
  }

  /**
   * Mahasiswa.dosenWali
   */
  export type Mahasiswa$dosenWaliArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dosen
     */
    select?: DosenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dosen
     */
    omit?: DosenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DosenInclude<ExtArgs> | null
    where?: DosenWhereInput
  }

  /**
   * Mahasiswa without action
   */
  export type MahasiswaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mahasiswa
     */
    select?: MahasiswaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mahasiswa
     */
    omit?: MahasiswaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MahasiswaInclude<ExtArgs> | null
  }


  /**
   * Model MataKuliah
   */

  export type AggregateMataKuliah = {
    _count: MataKuliahCountAggregateOutputType | null
    _avg: MataKuliahAvgAggregateOutputType | null
    _sum: MataKuliahSumAggregateOutputType | null
    _min: MataKuliahMinAggregateOutputType | null
    _max: MataKuliahMaxAggregateOutputType | null
  }

  export type MataKuliahAvgAggregateOutputType = {
    sks: number | null
    semester: number | null
  }

  export type MataKuliahSumAggregateOutputType = {
    sks: number | null
    semester: number | null
  }

  export type MataKuliahMinAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    sks: number | null
    semester: number | null
    prodiId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MataKuliahMaxAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    sks: number | null
    semester: number | null
    prodiId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MataKuliahCountAggregateOutputType = {
    id: number
    kode: number
    nama: number
    sks: number
    semester: number
    prodiId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MataKuliahAvgAggregateInputType = {
    sks?: true
    semester?: true
  }

  export type MataKuliahSumAggregateInputType = {
    sks?: true
    semester?: true
  }

  export type MataKuliahMinAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    sks?: true
    semester?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MataKuliahMaxAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    sks?: true
    semester?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MataKuliahCountAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    sks?: true
    semester?: true
    prodiId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MataKuliahAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MataKuliah to aggregate.
     */
    where?: MataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MataKuliahs to fetch.
     */
    orderBy?: MataKuliahOrderByWithRelationInput | MataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MataKuliahs
    **/
    _count?: true | MataKuliahCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MataKuliahAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MataKuliahSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MataKuliahMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MataKuliahMaxAggregateInputType
  }

  export type GetMataKuliahAggregateType<T extends MataKuliahAggregateArgs> = {
        [P in keyof T & keyof AggregateMataKuliah]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMataKuliah[P]>
      : GetScalarType<T[P], AggregateMataKuliah[P]>
  }




  export type MataKuliahGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MataKuliahWhereInput
    orderBy?: MataKuliahOrderByWithAggregationInput | MataKuliahOrderByWithAggregationInput[]
    by: MataKuliahScalarFieldEnum[] | MataKuliahScalarFieldEnum
    having?: MataKuliahScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MataKuliahCountAggregateInputType | true
    _avg?: MataKuliahAvgAggregateInputType
    _sum?: MataKuliahSumAggregateInputType
    _min?: MataKuliahMinAggregateInputType
    _max?: MataKuliahMaxAggregateInputType
  }

  export type MataKuliahGroupByOutputType = {
    id: string
    kode: string
    nama: string
    sks: number
    semester: number
    prodiId: string
    createdAt: Date
    updatedAt: Date
    _count: MataKuliahCountAggregateOutputType | null
    _avg: MataKuliahAvgAggregateOutputType | null
    _sum: MataKuliahSumAggregateOutputType | null
    _min: MataKuliahMinAggregateOutputType | null
    _max: MataKuliahMaxAggregateOutputType | null
  }

  type GetMataKuliahGroupByPayload<T extends MataKuliahGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MataKuliahGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MataKuliahGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MataKuliahGroupByOutputType[P]>
            : GetScalarType<T[P], MataKuliahGroupByOutputType[P]>
        }
      >
    >


  export type MataKuliahSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    sks?: boolean
    semester?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    prasyaratUntuk?: boolean | MataKuliah$prasyaratUntukArgs<ExtArgs>
    prasyaratDari?: boolean | MataKuliah$prasyaratDariArgs<ExtArgs>
    _count?: boolean | MataKuliahCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mataKuliah"]>

  export type MataKuliahSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    sks?: boolean
    semester?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mataKuliah"]>

  export type MataKuliahSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    sks?: boolean
    semester?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mataKuliah"]>

  export type MataKuliahSelectScalar = {
    id?: boolean
    kode?: boolean
    nama?: boolean
    sks?: boolean
    semester?: boolean
    prodiId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MataKuliahOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kode" | "nama" | "sks" | "semester" | "prodiId" | "createdAt" | "updatedAt", ExtArgs["result"]["mataKuliah"]>
  export type MataKuliahInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
    prasyaratUntuk?: boolean | MataKuliah$prasyaratUntukArgs<ExtArgs>
    prasyaratDari?: boolean | MataKuliah$prasyaratDariArgs<ExtArgs>
    _count?: boolean | MataKuliahCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MataKuliahIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }
  export type MataKuliahIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programStudi?: boolean | ProgramStudiDefaultArgs<ExtArgs>
  }

  export type $MataKuliahPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MataKuliah"
    objects: {
      programStudi: Prisma.$ProgramStudiPayload<ExtArgs>
      prasyaratUntuk: Prisma.$PrasyaratMataKuliahPayload<ExtArgs>[]
      prasyaratDari: Prisma.$PrasyaratMataKuliahPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kode: string
      nama: string
      sks: number
      semester: number
      prodiId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mataKuliah"]>
    composites: {}
  }

  type MataKuliahGetPayload<S extends boolean | null | undefined | MataKuliahDefaultArgs> = $Result.GetResult<Prisma.$MataKuliahPayload, S>

  type MataKuliahCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MataKuliahFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MataKuliahCountAggregateInputType | true
    }

  export interface MataKuliahDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MataKuliah'], meta: { name: 'MataKuliah' } }
    /**
     * Find zero or one MataKuliah that matches the filter.
     * @param {MataKuliahFindUniqueArgs} args - Arguments to find a MataKuliah
     * @example
     * // Get one MataKuliah
     * const mataKuliah = await prisma.mataKuliah.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MataKuliahFindUniqueArgs>(args: SelectSubset<T, MataKuliahFindUniqueArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MataKuliah that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MataKuliahFindUniqueOrThrowArgs} args - Arguments to find a MataKuliah
     * @example
     * // Get one MataKuliah
     * const mataKuliah = await prisma.mataKuliah.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MataKuliahFindUniqueOrThrowArgs>(args: SelectSubset<T, MataKuliahFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MataKuliah that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahFindFirstArgs} args - Arguments to find a MataKuliah
     * @example
     * // Get one MataKuliah
     * const mataKuliah = await prisma.mataKuliah.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MataKuliahFindFirstArgs>(args?: SelectSubset<T, MataKuliahFindFirstArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MataKuliah that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahFindFirstOrThrowArgs} args - Arguments to find a MataKuliah
     * @example
     * // Get one MataKuliah
     * const mataKuliah = await prisma.mataKuliah.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MataKuliahFindFirstOrThrowArgs>(args?: SelectSubset<T, MataKuliahFindFirstOrThrowArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MataKuliahs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MataKuliahs
     * const mataKuliahs = await prisma.mataKuliah.findMany()
     * 
     * // Get first 10 MataKuliahs
     * const mataKuliahs = await prisma.mataKuliah.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mataKuliahWithIdOnly = await prisma.mataKuliah.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MataKuliahFindManyArgs>(args?: SelectSubset<T, MataKuliahFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MataKuliah.
     * @param {MataKuliahCreateArgs} args - Arguments to create a MataKuliah.
     * @example
     * // Create one MataKuliah
     * const MataKuliah = await prisma.mataKuliah.create({
     *   data: {
     *     // ... data to create a MataKuliah
     *   }
     * })
     * 
     */
    create<T extends MataKuliahCreateArgs>(args: SelectSubset<T, MataKuliahCreateArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MataKuliahs.
     * @param {MataKuliahCreateManyArgs} args - Arguments to create many MataKuliahs.
     * @example
     * // Create many MataKuliahs
     * const mataKuliah = await prisma.mataKuliah.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MataKuliahCreateManyArgs>(args?: SelectSubset<T, MataKuliahCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MataKuliahs and returns the data saved in the database.
     * @param {MataKuliahCreateManyAndReturnArgs} args - Arguments to create many MataKuliahs.
     * @example
     * // Create many MataKuliahs
     * const mataKuliah = await prisma.mataKuliah.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MataKuliahs and only return the `id`
     * const mataKuliahWithIdOnly = await prisma.mataKuliah.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MataKuliahCreateManyAndReturnArgs>(args?: SelectSubset<T, MataKuliahCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MataKuliah.
     * @param {MataKuliahDeleteArgs} args - Arguments to delete one MataKuliah.
     * @example
     * // Delete one MataKuliah
     * const MataKuliah = await prisma.mataKuliah.delete({
     *   where: {
     *     // ... filter to delete one MataKuliah
     *   }
     * })
     * 
     */
    delete<T extends MataKuliahDeleteArgs>(args: SelectSubset<T, MataKuliahDeleteArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MataKuliah.
     * @param {MataKuliahUpdateArgs} args - Arguments to update one MataKuliah.
     * @example
     * // Update one MataKuliah
     * const mataKuliah = await prisma.mataKuliah.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MataKuliahUpdateArgs>(args: SelectSubset<T, MataKuliahUpdateArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MataKuliahs.
     * @param {MataKuliahDeleteManyArgs} args - Arguments to filter MataKuliahs to delete.
     * @example
     * // Delete a few MataKuliahs
     * const { count } = await prisma.mataKuliah.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MataKuliahDeleteManyArgs>(args?: SelectSubset<T, MataKuliahDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MataKuliahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MataKuliahs
     * const mataKuliah = await prisma.mataKuliah.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MataKuliahUpdateManyArgs>(args: SelectSubset<T, MataKuliahUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MataKuliahs and returns the data updated in the database.
     * @param {MataKuliahUpdateManyAndReturnArgs} args - Arguments to update many MataKuliahs.
     * @example
     * // Update many MataKuliahs
     * const mataKuliah = await prisma.mataKuliah.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MataKuliahs and only return the `id`
     * const mataKuliahWithIdOnly = await prisma.mataKuliah.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MataKuliahUpdateManyAndReturnArgs>(args: SelectSubset<T, MataKuliahUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MataKuliah.
     * @param {MataKuliahUpsertArgs} args - Arguments to update or create a MataKuliah.
     * @example
     * // Update or create a MataKuliah
     * const mataKuliah = await prisma.mataKuliah.upsert({
     *   create: {
     *     // ... data to create a MataKuliah
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MataKuliah we want to update
     *   }
     * })
     */
    upsert<T extends MataKuliahUpsertArgs>(args: SelectSubset<T, MataKuliahUpsertArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MataKuliahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahCountArgs} args - Arguments to filter MataKuliahs to count.
     * @example
     * // Count the number of MataKuliahs
     * const count = await prisma.mataKuliah.count({
     *   where: {
     *     // ... the filter for the MataKuliahs we want to count
     *   }
     * })
    **/
    count<T extends MataKuliahCountArgs>(
      args?: Subset<T, MataKuliahCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MataKuliahCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MataKuliah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MataKuliahAggregateArgs>(args: Subset<T, MataKuliahAggregateArgs>): Prisma.PrismaPromise<GetMataKuliahAggregateType<T>>

    /**
     * Group by MataKuliah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MataKuliahGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MataKuliahGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MataKuliahGroupByArgs['orderBy'] }
        : { orderBy?: MataKuliahGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MataKuliahGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMataKuliahGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MataKuliah model
   */
  readonly fields: MataKuliahFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MataKuliah.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MataKuliahClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programStudi<T extends ProgramStudiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProgramStudiDefaultArgs<ExtArgs>>): Prisma__ProgramStudiClient<$Result.GetResult<Prisma.$ProgramStudiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    prasyaratUntuk<T extends MataKuliah$prasyaratUntukArgs<ExtArgs> = {}>(args?: Subset<T, MataKuliah$prasyaratUntukArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    prasyaratDari<T extends MataKuliah$prasyaratDariArgs<ExtArgs> = {}>(args?: Subset<T, MataKuliah$prasyaratDariArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MataKuliah model
   */
  interface MataKuliahFieldRefs {
    readonly id: FieldRef<"MataKuliah", 'String'>
    readonly kode: FieldRef<"MataKuliah", 'String'>
    readonly nama: FieldRef<"MataKuliah", 'String'>
    readonly sks: FieldRef<"MataKuliah", 'Int'>
    readonly semester: FieldRef<"MataKuliah", 'Int'>
    readonly prodiId: FieldRef<"MataKuliah", 'String'>
    readonly createdAt: FieldRef<"MataKuliah", 'DateTime'>
    readonly updatedAt: FieldRef<"MataKuliah", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MataKuliah findUnique
   */
  export type MataKuliahFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which MataKuliah to fetch.
     */
    where: MataKuliahWhereUniqueInput
  }

  /**
   * MataKuliah findUniqueOrThrow
   */
  export type MataKuliahFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which MataKuliah to fetch.
     */
    where: MataKuliahWhereUniqueInput
  }

  /**
   * MataKuliah findFirst
   */
  export type MataKuliahFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which MataKuliah to fetch.
     */
    where?: MataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MataKuliahs to fetch.
     */
    orderBy?: MataKuliahOrderByWithRelationInput | MataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MataKuliahs.
     */
    cursor?: MataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MataKuliahs.
     */
    distinct?: MataKuliahScalarFieldEnum | MataKuliahScalarFieldEnum[]
  }

  /**
   * MataKuliah findFirstOrThrow
   */
  export type MataKuliahFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which MataKuliah to fetch.
     */
    where?: MataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MataKuliahs to fetch.
     */
    orderBy?: MataKuliahOrderByWithRelationInput | MataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MataKuliahs.
     */
    cursor?: MataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MataKuliahs.
     */
    distinct?: MataKuliahScalarFieldEnum | MataKuliahScalarFieldEnum[]
  }

  /**
   * MataKuliah findMany
   */
  export type MataKuliahFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which MataKuliahs to fetch.
     */
    where?: MataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MataKuliahs to fetch.
     */
    orderBy?: MataKuliahOrderByWithRelationInput | MataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MataKuliahs.
     */
    cursor?: MataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MataKuliahs.
     */
    distinct?: MataKuliahScalarFieldEnum | MataKuliahScalarFieldEnum[]
  }

  /**
   * MataKuliah create
   */
  export type MataKuliahCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * The data needed to create a MataKuliah.
     */
    data: XOR<MataKuliahCreateInput, MataKuliahUncheckedCreateInput>
  }

  /**
   * MataKuliah createMany
   */
  export type MataKuliahCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MataKuliahs.
     */
    data: MataKuliahCreateManyInput | MataKuliahCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MataKuliah createManyAndReturn
   */
  export type MataKuliahCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * The data used to create many MataKuliahs.
     */
    data: MataKuliahCreateManyInput | MataKuliahCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MataKuliah update
   */
  export type MataKuliahUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * The data needed to update a MataKuliah.
     */
    data: XOR<MataKuliahUpdateInput, MataKuliahUncheckedUpdateInput>
    /**
     * Choose, which MataKuliah to update.
     */
    where: MataKuliahWhereUniqueInput
  }

  /**
   * MataKuliah updateMany
   */
  export type MataKuliahUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MataKuliahs.
     */
    data: XOR<MataKuliahUpdateManyMutationInput, MataKuliahUncheckedUpdateManyInput>
    /**
     * Filter which MataKuliahs to update
     */
    where?: MataKuliahWhereInput
    /**
     * Limit how many MataKuliahs to update.
     */
    limit?: number
  }

  /**
   * MataKuliah updateManyAndReturn
   */
  export type MataKuliahUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * The data used to update MataKuliahs.
     */
    data: XOR<MataKuliahUpdateManyMutationInput, MataKuliahUncheckedUpdateManyInput>
    /**
     * Filter which MataKuliahs to update
     */
    where?: MataKuliahWhereInput
    /**
     * Limit how many MataKuliahs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MataKuliah upsert
   */
  export type MataKuliahUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * The filter to search for the MataKuliah to update in case it exists.
     */
    where: MataKuliahWhereUniqueInput
    /**
     * In case the MataKuliah found by the `where` argument doesn't exist, create a new MataKuliah with this data.
     */
    create: XOR<MataKuliahCreateInput, MataKuliahUncheckedCreateInput>
    /**
     * In case the MataKuliah was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MataKuliahUpdateInput, MataKuliahUncheckedUpdateInput>
  }

  /**
   * MataKuliah delete
   */
  export type MataKuliahDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
    /**
     * Filter which MataKuliah to delete.
     */
    where: MataKuliahWhereUniqueInput
  }

  /**
   * MataKuliah deleteMany
   */
  export type MataKuliahDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MataKuliahs to delete
     */
    where?: MataKuliahWhereInput
    /**
     * Limit how many MataKuliahs to delete.
     */
    limit?: number
  }

  /**
   * MataKuliah.prasyaratUntuk
   */
  export type MataKuliah$prasyaratUntukArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    where?: PrasyaratMataKuliahWhereInput
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrasyaratMataKuliahScalarFieldEnum | PrasyaratMataKuliahScalarFieldEnum[]
  }

  /**
   * MataKuliah.prasyaratDari
   */
  export type MataKuliah$prasyaratDariArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    where?: PrasyaratMataKuliahWhereInput
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrasyaratMataKuliahScalarFieldEnum | PrasyaratMataKuliahScalarFieldEnum[]
  }

  /**
   * MataKuliah without action
   */
  export type MataKuliahDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MataKuliah
     */
    select?: MataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MataKuliah
     */
    omit?: MataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MataKuliahInclude<ExtArgs> | null
  }


  /**
   * Model PrasyaratMataKuliah
   */

  export type AggregatePrasyaratMataKuliah = {
    _count: PrasyaratMataKuliahCountAggregateOutputType | null
    _min: PrasyaratMataKuliahMinAggregateOutputType | null
    _max: PrasyaratMataKuliahMaxAggregateOutputType | null
  }

  export type PrasyaratMataKuliahMinAggregateOutputType = {
    mataKuliahId: string | null
    syaratMataKuliahId: string | null
  }

  export type PrasyaratMataKuliahMaxAggregateOutputType = {
    mataKuliahId: string | null
    syaratMataKuliahId: string | null
  }

  export type PrasyaratMataKuliahCountAggregateOutputType = {
    mataKuliahId: number
    syaratMataKuliahId: number
    _all: number
  }


  export type PrasyaratMataKuliahMinAggregateInputType = {
    mataKuliahId?: true
    syaratMataKuliahId?: true
  }

  export type PrasyaratMataKuliahMaxAggregateInputType = {
    mataKuliahId?: true
    syaratMataKuliahId?: true
  }

  export type PrasyaratMataKuliahCountAggregateInputType = {
    mataKuliahId?: true
    syaratMataKuliahId?: true
    _all?: true
  }

  export type PrasyaratMataKuliahAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PrasyaratMataKuliah to aggregate.
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrasyaratMataKuliahs to fetch.
     */
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrasyaratMataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrasyaratMataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PrasyaratMataKuliahs
    **/
    _count?: true | PrasyaratMataKuliahCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PrasyaratMataKuliahMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PrasyaratMataKuliahMaxAggregateInputType
  }

  export type GetPrasyaratMataKuliahAggregateType<T extends PrasyaratMataKuliahAggregateArgs> = {
        [P in keyof T & keyof AggregatePrasyaratMataKuliah]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePrasyaratMataKuliah[P]>
      : GetScalarType<T[P], AggregatePrasyaratMataKuliah[P]>
  }




  export type PrasyaratMataKuliahGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PrasyaratMataKuliahWhereInput
    orderBy?: PrasyaratMataKuliahOrderByWithAggregationInput | PrasyaratMataKuliahOrderByWithAggregationInput[]
    by: PrasyaratMataKuliahScalarFieldEnum[] | PrasyaratMataKuliahScalarFieldEnum
    having?: PrasyaratMataKuliahScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PrasyaratMataKuliahCountAggregateInputType | true
    _min?: PrasyaratMataKuliahMinAggregateInputType
    _max?: PrasyaratMataKuliahMaxAggregateInputType
  }

  export type PrasyaratMataKuliahGroupByOutputType = {
    mataKuliahId: string
    syaratMataKuliahId: string
    _count: PrasyaratMataKuliahCountAggregateOutputType | null
    _min: PrasyaratMataKuliahMinAggregateOutputType | null
    _max: PrasyaratMataKuliahMaxAggregateOutputType | null
  }

  type GetPrasyaratMataKuliahGroupByPayload<T extends PrasyaratMataKuliahGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PrasyaratMataKuliahGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PrasyaratMataKuliahGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PrasyaratMataKuliahGroupByOutputType[P]>
            : GetScalarType<T[P], PrasyaratMataKuliahGroupByOutputType[P]>
        }
      >
    >


  export type PrasyaratMataKuliahSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mataKuliahId?: boolean
    syaratMataKuliahId?: boolean
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prasyaratMataKuliah"]>

  export type PrasyaratMataKuliahSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mataKuliahId?: boolean
    syaratMataKuliahId?: boolean
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prasyaratMataKuliah"]>

  export type PrasyaratMataKuliahSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mataKuliahId?: boolean
    syaratMataKuliahId?: boolean
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["prasyaratMataKuliah"]>

  export type PrasyaratMataKuliahSelectScalar = {
    mataKuliahId?: boolean
    syaratMataKuliahId?: boolean
  }

  export type PrasyaratMataKuliahOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"mataKuliahId" | "syaratMataKuliahId", ExtArgs["result"]["prasyaratMataKuliah"]>
  export type PrasyaratMataKuliahInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }
  export type PrasyaratMataKuliahIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }
  export type PrasyaratMataKuliahIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
    syaratMataKuliah?: boolean | MataKuliahDefaultArgs<ExtArgs>
  }

  export type $PrasyaratMataKuliahPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PrasyaratMataKuliah"
    objects: {
      mataKuliah: Prisma.$MataKuliahPayload<ExtArgs>
      syaratMataKuliah: Prisma.$MataKuliahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      mataKuliahId: string
      syaratMataKuliahId: string
    }, ExtArgs["result"]["prasyaratMataKuliah"]>
    composites: {}
  }

  type PrasyaratMataKuliahGetPayload<S extends boolean | null | undefined | PrasyaratMataKuliahDefaultArgs> = $Result.GetResult<Prisma.$PrasyaratMataKuliahPayload, S>

  type PrasyaratMataKuliahCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PrasyaratMataKuliahFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PrasyaratMataKuliahCountAggregateInputType | true
    }

  export interface PrasyaratMataKuliahDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PrasyaratMataKuliah'], meta: { name: 'PrasyaratMataKuliah' } }
    /**
     * Find zero or one PrasyaratMataKuliah that matches the filter.
     * @param {PrasyaratMataKuliahFindUniqueArgs} args - Arguments to find a PrasyaratMataKuliah
     * @example
     * // Get one PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PrasyaratMataKuliahFindUniqueArgs>(args: SelectSubset<T, PrasyaratMataKuliahFindUniqueArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PrasyaratMataKuliah that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PrasyaratMataKuliahFindUniqueOrThrowArgs} args - Arguments to find a PrasyaratMataKuliah
     * @example
     * // Get one PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PrasyaratMataKuliahFindUniqueOrThrowArgs>(args: SelectSubset<T, PrasyaratMataKuliahFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PrasyaratMataKuliah that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahFindFirstArgs} args - Arguments to find a PrasyaratMataKuliah
     * @example
     * // Get one PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PrasyaratMataKuliahFindFirstArgs>(args?: SelectSubset<T, PrasyaratMataKuliahFindFirstArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PrasyaratMataKuliah that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahFindFirstOrThrowArgs} args - Arguments to find a PrasyaratMataKuliah
     * @example
     * // Get one PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PrasyaratMataKuliahFindFirstOrThrowArgs>(args?: SelectSubset<T, PrasyaratMataKuliahFindFirstOrThrowArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PrasyaratMataKuliahs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PrasyaratMataKuliahs
     * const prasyaratMataKuliahs = await prisma.prasyaratMataKuliah.findMany()
     * 
     * // Get first 10 PrasyaratMataKuliahs
     * const prasyaratMataKuliahs = await prisma.prasyaratMataKuliah.findMany({ take: 10 })
     * 
     * // Only select the `mataKuliahId`
     * const prasyaratMataKuliahWithMataKuliahIdOnly = await prisma.prasyaratMataKuliah.findMany({ select: { mataKuliahId: true } })
     * 
     */
    findMany<T extends PrasyaratMataKuliahFindManyArgs>(args?: SelectSubset<T, PrasyaratMataKuliahFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PrasyaratMataKuliah.
     * @param {PrasyaratMataKuliahCreateArgs} args - Arguments to create a PrasyaratMataKuliah.
     * @example
     * // Create one PrasyaratMataKuliah
     * const PrasyaratMataKuliah = await prisma.prasyaratMataKuliah.create({
     *   data: {
     *     // ... data to create a PrasyaratMataKuliah
     *   }
     * })
     * 
     */
    create<T extends PrasyaratMataKuliahCreateArgs>(args: SelectSubset<T, PrasyaratMataKuliahCreateArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PrasyaratMataKuliahs.
     * @param {PrasyaratMataKuliahCreateManyArgs} args - Arguments to create many PrasyaratMataKuliahs.
     * @example
     * // Create many PrasyaratMataKuliahs
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PrasyaratMataKuliahCreateManyArgs>(args?: SelectSubset<T, PrasyaratMataKuliahCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PrasyaratMataKuliahs and returns the data saved in the database.
     * @param {PrasyaratMataKuliahCreateManyAndReturnArgs} args - Arguments to create many PrasyaratMataKuliahs.
     * @example
     * // Create many PrasyaratMataKuliahs
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PrasyaratMataKuliahs and only return the `mataKuliahId`
     * const prasyaratMataKuliahWithMataKuliahIdOnly = await prisma.prasyaratMataKuliah.createManyAndReturn({
     *   select: { mataKuliahId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PrasyaratMataKuliahCreateManyAndReturnArgs>(args?: SelectSubset<T, PrasyaratMataKuliahCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PrasyaratMataKuliah.
     * @param {PrasyaratMataKuliahDeleteArgs} args - Arguments to delete one PrasyaratMataKuliah.
     * @example
     * // Delete one PrasyaratMataKuliah
     * const PrasyaratMataKuliah = await prisma.prasyaratMataKuliah.delete({
     *   where: {
     *     // ... filter to delete one PrasyaratMataKuliah
     *   }
     * })
     * 
     */
    delete<T extends PrasyaratMataKuliahDeleteArgs>(args: SelectSubset<T, PrasyaratMataKuliahDeleteArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PrasyaratMataKuliah.
     * @param {PrasyaratMataKuliahUpdateArgs} args - Arguments to update one PrasyaratMataKuliah.
     * @example
     * // Update one PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PrasyaratMataKuliahUpdateArgs>(args: SelectSubset<T, PrasyaratMataKuliahUpdateArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PrasyaratMataKuliahs.
     * @param {PrasyaratMataKuliahDeleteManyArgs} args - Arguments to filter PrasyaratMataKuliahs to delete.
     * @example
     * // Delete a few PrasyaratMataKuliahs
     * const { count } = await prisma.prasyaratMataKuliah.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PrasyaratMataKuliahDeleteManyArgs>(args?: SelectSubset<T, PrasyaratMataKuliahDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PrasyaratMataKuliahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PrasyaratMataKuliahs
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PrasyaratMataKuliahUpdateManyArgs>(args: SelectSubset<T, PrasyaratMataKuliahUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PrasyaratMataKuliahs and returns the data updated in the database.
     * @param {PrasyaratMataKuliahUpdateManyAndReturnArgs} args - Arguments to update many PrasyaratMataKuliahs.
     * @example
     * // Update many PrasyaratMataKuliahs
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PrasyaratMataKuliahs and only return the `mataKuliahId`
     * const prasyaratMataKuliahWithMataKuliahIdOnly = await prisma.prasyaratMataKuliah.updateManyAndReturn({
     *   select: { mataKuliahId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PrasyaratMataKuliahUpdateManyAndReturnArgs>(args: SelectSubset<T, PrasyaratMataKuliahUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PrasyaratMataKuliah.
     * @param {PrasyaratMataKuliahUpsertArgs} args - Arguments to update or create a PrasyaratMataKuliah.
     * @example
     * // Update or create a PrasyaratMataKuliah
     * const prasyaratMataKuliah = await prisma.prasyaratMataKuliah.upsert({
     *   create: {
     *     // ... data to create a PrasyaratMataKuliah
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PrasyaratMataKuliah we want to update
     *   }
     * })
     */
    upsert<T extends PrasyaratMataKuliahUpsertArgs>(args: SelectSubset<T, PrasyaratMataKuliahUpsertArgs<ExtArgs>>): Prisma__PrasyaratMataKuliahClient<$Result.GetResult<Prisma.$PrasyaratMataKuliahPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PrasyaratMataKuliahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahCountArgs} args - Arguments to filter PrasyaratMataKuliahs to count.
     * @example
     * // Count the number of PrasyaratMataKuliahs
     * const count = await prisma.prasyaratMataKuliah.count({
     *   where: {
     *     // ... the filter for the PrasyaratMataKuliahs we want to count
     *   }
     * })
    **/
    count<T extends PrasyaratMataKuliahCountArgs>(
      args?: Subset<T, PrasyaratMataKuliahCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PrasyaratMataKuliahCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PrasyaratMataKuliah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PrasyaratMataKuliahAggregateArgs>(args: Subset<T, PrasyaratMataKuliahAggregateArgs>): Prisma.PrismaPromise<GetPrasyaratMataKuliahAggregateType<T>>

    /**
     * Group by PrasyaratMataKuliah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrasyaratMataKuliahGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PrasyaratMataKuliahGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PrasyaratMataKuliahGroupByArgs['orderBy'] }
        : { orderBy?: PrasyaratMataKuliahGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PrasyaratMataKuliahGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrasyaratMataKuliahGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PrasyaratMataKuliah model
   */
  readonly fields: PrasyaratMataKuliahFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PrasyaratMataKuliah.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PrasyaratMataKuliahClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mataKuliah<T extends MataKuliahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MataKuliahDefaultArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    syaratMataKuliah<T extends MataKuliahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MataKuliahDefaultArgs<ExtArgs>>): Prisma__MataKuliahClient<$Result.GetResult<Prisma.$MataKuliahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PrasyaratMataKuliah model
   */
  interface PrasyaratMataKuliahFieldRefs {
    readonly mataKuliahId: FieldRef<"PrasyaratMataKuliah", 'String'>
    readonly syaratMataKuliahId: FieldRef<"PrasyaratMataKuliah", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PrasyaratMataKuliah findUnique
   */
  export type PrasyaratMataKuliahFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which PrasyaratMataKuliah to fetch.
     */
    where: PrasyaratMataKuliahWhereUniqueInput
  }

  /**
   * PrasyaratMataKuliah findUniqueOrThrow
   */
  export type PrasyaratMataKuliahFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which PrasyaratMataKuliah to fetch.
     */
    where: PrasyaratMataKuliahWhereUniqueInput
  }

  /**
   * PrasyaratMataKuliah findFirst
   */
  export type PrasyaratMataKuliahFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which PrasyaratMataKuliah to fetch.
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrasyaratMataKuliahs to fetch.
     */
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PrasyaratMataKuliahs.
     */
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrasyaratMataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrasyaratMataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PrasyaratMataKuliahs.
     */
    distinct?: PrasyaratMataKuliahScalarFieldEnum | PrasyaratMataKuliahScalarFieldEnum[]
  }

  /**
   * PrasyaratMataKuliah findFirstOrThrow
   */
  export type PrasyaratMataKuliahFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which PrasyaratMataKuliah to fetch.
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrasyaratMataKuliahs to fetch.
     */
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PrasyaratMataKuliahs.
     */
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrasyaratMataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrasyaratMataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PrasyaratMataKuliahs.
     */
    distinct?: PrasyaratMataKuliahScalarFieldEnum | PrasyaratMataKuliahScalarFieldEnum[]
  }

  /**
   * PrasyaratMataKuliah findMany
   */
  export type PrasyaratMataKuliahFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter, which PrasyaratMataKuliahs to fetch.
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PrasyaratMataKuliahs to fetch.
     */
    orderBy?: PrasyaratMataKuliahOrderByWithRelationInput | PrasyaratMataKuliahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PrasyaratMataKuliahs.
     */
    cursor?: PrasyaratMataKuliahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PrasyaratMataKuliahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PrasyaratMataKuliahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PrasyaratMataKuliahs.
     */
    distinct?: PrasyaratMataKuliahScalarFieldEnum | PrasyaratMataKuliahScalarFieldEnum[]
  }

  /**
   * PrasyaratMataKuliah create
   */
  export type PrasyaratMataKuliahCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * The data needed to create a PrasyaratMataKuliah.
     */
    data: XOR<PrasyaratMataKuliahCreateInput, PrasyaratMataKuliahUncheckedCreateInput>
  }

  /**
   * PrasyaratMataKuliah createMany
   */
  export type PrasyaratMataKuliahCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PrasyaratMataKuliahs.
     */
    data: PrasyaratMataKuliahCreateManyInput | PrasyaratMataKuliahCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PrasyaratMataKuliah createManyAndReturn
   */
  export type PrasyaratMataKuliahCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * The data used to create many PrasyaratMataKuliahs.
     */
    data: PrasyaratMataKuliahCreateManyInput | PrasyaratMataKuliahCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PrasyaratMataKuliah update
   */
  export type PrasyaratMataKuliahUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * The data needed to update a PrasyaratMataKuliah.
     */
    data: XOR<PrasyaratMataKuliahUpdateInput, PrasyaratMataKuliahUncheckedUpdateInput>
    /**
     * Choose, which PrasyaratMataKuliah to update.
     */
    where: PrasyaratMataKuliahWhereUniqueInput
  }

  /**
   * PrasyaratMataKuliah updateMany
   */
  export type PrasyaratMataKuliahUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PrasyaratMataKuliahs.
     */
    data: XOR<PrasyaratMataKuliahUpdateManyMutationInput, PrasyaratMataKuliahUncheckedUpdateManyInput>
    /**
     * Filter which PrasyaratMataKuliahs to update
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * Limit how many PrasyaratMataKuliahs to update.
     */
    limit?: number
  }

  /**
   * PrasyaratMataKuliah updateManyAndReturn
   */
  export type PrasyaratMataKuliahUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * The data used to update PrasyaratMataKuliahs.
     */
    data: XOR<PrasyaratMataKuliahUpdateManyMutationInput, PrasyaratMataKuliahUncheckedUpdateManyInput>
    /**
     * Filter which PrasyaratMataKuliahs to update
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * Limit how many PrasyaratMataKuliahs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PrasyaratMataKuliah upsert
   */
  export type PrasyaratMataKuliahUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * The filter to search for the PrasyaratMataKuliah to update in case it exists.
     */
    where: PrasyaratMataKuliahWhereUniqueInput
    /**
     * In case the PrasyaratMataKuliah found by the `where` argument doesn't exist, create a new PrasyaratMataKuliah with this data.
     */
    create: XOR<PrasyaratMataKuliahCreateInput, PrasyaratMataKuliahUncheckedCreateInput>
    /**
     * In case the PrasyaratMataKuliah was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PrasyaratMataKuliahUpdateInput, PrasyaratMataKuliahUncheckedUpdateInput>
  }

  /**
   * PrasyaratMataKuliah delete
   */
  export type PrasyaratMataKuliahDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
    /**
     * Filter which PrasyaratMataKuliah to delete.
     */
    where: PrasyaratMataKuliahWhereUniqueInput
  }

  /**
   * PrasyaratMataKuliah deleteMany
   */
  export type PrasyaratMataKuliahDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PrasyaratMataKuliahs to delete
     */
    where?: PrasyaratMataKuliahWhereInput
    /**
     * Limit how many PrasyaratMataKuliahs to delete.
     */
    limit?: number
  }

  /**
   * PrasyaratMataKuliah without action
   */
  export type PrasyaratMataKuliahDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrasyaratMataKuliah
     */
    select?: PrasyaratMataKuliahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PrasyaratMataKuliah
     */
    omit?: PrasyaratMataKuliahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PrasyaratMataKuliahInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const FakultasScalarFieldEnum: {
    id: 'id',
    kode: 'kode',
    nama: 'nama',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FakultasScalarFieldEnum = (typeof FakultasScalarFieldEnum)[keyof typeof FakultasScalarFieldEnum]


  export const ProgramStudiScalarFieldEnum: {
    id: 'id',
    kode: 'kode',
    nama: 'nama',
    jenjang: 'jenjang',
    fakultasId: 'fakultasId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProgramStudiScalarFieldEnum = (typeof ProgramStudiScalarFieldEnum)[keyof typeof ProgramStudiScalarFieldEnum]


  export const DosenScalarFieldEnum: {
    id: 'id',
    nidn: 'nidn',
    namaLengkap: 'namaLengkap',
    prodiId: 'prodiId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DosenScalarFieldEnum = (typeof DosenScalarFieldEnum)[keyof typeof DosenScalarFieldEnum]


  export const MahasiswaScalarFieldEnum: {
    id: 'id',
    nim: 'nim',
    namaLengkap: 'namaLengkap',
    angkatan: 'angkatan',
    status: 'status',
    prodiId: 'prodiId',
    dosenWaliId: 'dosenWaliId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MahasiswaScalarFieldEnum = (typeof MahasiswaScalarFieldEnum)[keyof typeof MahasiswaScalarFieldEnum]


  export const MataKuliahScalarFieldEnum: {
    id: 'id',
    kode: 'kode',
    nama: 'nama',
    sks: 'sks',
    semester: 'semester',
    prodiId: 'prodiId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MataKuliahScalarFieldEnum = (typeof MataKuliahScalarFieldEnum)[keyof typeof MataKuliahScalarFieldEnum]


  export const PrasyaratMataKuliahScalarFieldEnum: {
    mataKuliahId: 'mataKuliahId',
    syaratMataKuliahId: 'syaratMataKuliahId'
  };

  export type PrasyaratMataKuliahScalarFieldEnum = (typeof PrasyaratMataKuliahScalarFieldEnum)[keyof typeof PrasyaratMataKuliahScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'StatusMhs'
   */
  export type EnumStatusMhsFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMhs'>
    


  /**
   * Reference to a field of type 'StatusMhs[]'
   */
  export type ListEnumStatusMhsFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMhs[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type FakultasWhereInput = {
    AND?: FakultasWhereInput | FakultasWhereInput[]
    OR?: FakultasWhereInput[]
    NOT?: FakultasWhereInput | FakultasWhereInput[]
    id?: StringFilter<"Fakultas"> | string
    kode?: StringFilter<"Fakultas"> | string
    nama?: StringFilter<"Fakultas"> | string
    createdAt?: DateTimeFilter<"Fakultas"> | Date | string
    updatedAt?: DateTimeFilter<"Fakultas"> | Date | string
    programStudi?: ProgramStudiListRelationFilter
  }

  export type FakultasOrderByWithRelationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    programStudi?: ProgramStudiOrderByRelationAggregateInput
  }

  export type FakultasWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kode?: string
    AND?: FakultasWhereInput | FakultasWhereInput[]
    OR?: FakultasWhereInput[]
    NOT?: FakultasWhereInput | FakultasWhereInput[]
    nama?: StringFilter<"Fakultas"> | string
    createdAt?: DateTimeFilter<"Fakultas"> | Date | string
    updatedAt?: DateTimeFilter<"Fakultas"> | Date | string
    programStudi?: ProgramStudiListRelationFilter
  }, "id" | "kode">

  export type FakultasOrderByWithAggregationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FakultasCountOrderByAggregateInput
    _max?: FakultasMaxOrderByAggregateInput
    _min?: FakultasMinOrderByAggregateInput
  }

  export type FakultasScalarWhereWithAggregatesInput = {
    AND?: FakultasScalarWhereWithAggregatesInput | FakultasScalarWhereWithAggregatesInput[]
    OR?: FakultasScalarWhereWithAggregatesInput[]
    NOT?: FakultasScalarWhereWithAggregatesInput | FakultasScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Fakultas"> | string
    kode?: StringWithAggregatesFilter<"Fakultas"> | string
    nama?: StringWithAggregatesFilter<"Fakultas"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Fakultas"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Fakultas"> | Date | string
  }

  export type ProgramStudiWhereInput = {
    AND?: ProgramStudiWhereInput | ProgramStudiWhereInput[]
    OR?: ProgramStudiWhereInput[]
    NOT?: ProgramStudiWhereInput | ProgramStudiWhereInput[]
    id?: StringFilter<"ProgramStudi"> | string
    kode?: StringFilter<"ProgramStudi"> | string
    nama?: StringFilter<"ProgramStudi"> | string
    jenjang?: StringFilter<"ProgramStudi"> | string
    fakultasId?: StringFilter<"ProgramStudi"> | string
    createdAt?: DateTimeFilter<"ProgramStudi"> | Date | string
    updatedAt?: DateTimeFilter<"ProgramStudi"> | Date | string
    fakultas?: XOR<FakultasScalarRelationFilter, FakultasWhereInput>
    mahasiswa?: MahasiswaListRelationFilter
    mataKuliah?: MataKuliahListRelationFilter
    dosen?: DosenListRelationFilter
  }

  export type ProgramStudiOrderByWithRelationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    jenjang?: SortOrder
    fakultasId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fakultas?: FakultasOrderByWithRelationInput
    mahasiswa?: MahasiswaOrderByRelationAggregateInput
    mataKuliah?: MataKuliahOrderByRelationAggregateInput
    dosen?: DosenOrderByRelationAggregateInput
  }

  export type ProgramStudiWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kode?: string
    AND?: ProgramStudiWhereInput | ProgramStudiWhereInput[]
    OR?: ProgramStudiWhereInput[]
    NOT?: ProgramStudiWhereInput | ProgramStudiWhereInput[]
    nama?: StringFilter<"ProgramStudi"> | string
    jenjang?: StringFilter<"ProgramStudi"> | string
    fakultasId?: StringFilter<"ProgramStudi"> | string
    createdAt?: DateTimeFilter<"ProgramStudi"> | Date | string
    updatedAt?: DateTimeFilter<"ProgramStudi"> | Date | string
    fakultas?: XOR<FakultasScalarRelationFilter, FakultasWhereInput>
    mahasiswa?: MahasiswaListRelationFilter
    mataKuliah?: MataKuliahListRelationFilter
    dosen?: DosenListRelationFilter
  }, "id" | "kode">

  export type ProgramStudiOrderByWithAggregationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    jenjang?: SortOrder
    fakultasId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProgramStudiCountOrderByAggregateInput
    _max?: ProgramStudiMaxOrderByAggregateInput
    _min?: ProgramStudiMinOrderByAggregateInput
  }

  export type ProgramStudiScalarWhereWithAggregatesInput = {
    AND?: ProgramStudiScalarWhereWithAggregatesInput | ProgramStudiScalarWhereWithAggregatesInput[]
    OR?: ProgramStudiScalarWhereWithAggregatesInput[]
    NOT?: ProgramStudiScalarWhereWithAggregatesInput | ProgramStudiScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProgramStudi"> | string
    kode?: StringWithAggregatesFilter<"ProgramStudi"> | string
    nama?: StringWithAggregatesFilter<"ProgramStudi"> | string
    jenjang?: StringWithAggregatesFilter<"ProgramStudi"> | string
    fakultasId?: StringWithAggregatesFilter<"ProgramStudi"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ProgramStudi"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProgramStudi"> | Date | string
  }

  export type DosenWhereInput = {
    AND?: DosenWhereInput | DosenWhereInput[]
    OR?: DosenWhereInput[]
    NOT?: DosenWhereInput | DosenWhereInput[]
    id?: StringFilter<"Dosen"> | string
    nidn?: StringFilter<"Dosen"> | string
    namaLengkap?: StringFilter<"Dosen"> | string
    prodiId?: StringFilter<"Dosen"> | string
    createdAt?: DateTimeFilter<"Dosen"> | Date | string
    updatedAt?: DateTimeFilter<"Dosen"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    mahasiswaWali?: MahasiswaListRelationFilter
  }

  export type DosenOrderByWithRelationInput = {
    id?: SortOrder
    nidn?: SortOrder
    namaLengkap?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    programStudi?: ProgramStudiOrderByWithRelationInput
    mahasiswaWali?: MahasiswaOrderByRelationAggregateInput
  }

  export type DosenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nidn?: string
    AND?: DosenWhereInput | DosenWhereInput[]
    OR?: DosenWhereInput[]
    NOT?: DosenWhereInput | DosenWhereInput[]
    namaLengkap?: StringFilter<"Dosen"> | string
    prodiId?: StringFilter<"Dosen"> | string
    createdAt?: DateTimeFilter<"Dosen"> | Date | string
    updatedAt?: DateTimeFilter<"Dosen"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    mahasiswaWali?: MahasiswaListRelationFilter
  }, "id" | "nidn">

  export type DosenOrderByWithAggregationInput = {
    id?: SortOrder
    nidn?: SortOrder
    namaLengkap?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DosenCountOrderByAggregateInput
    _max?: DosenMaxOrderByAggregateInput
    _min?: DosenMinOrderByAggregateInput
  }

  export type DosenScalarWhereWithAggregatesInput = {
    AND?: DosenScalarWhereWithAggregatesInput | DosenScalarWhereWithAggregatesInput[]
    OR?: DosenScalarWhereWithAggregatesInput[]
    NOT?: DosenScalarWhereWithAggregatesInput | DosenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Dosen"> | string
    nidn?: StringWithAggregatesFilter<"Dosen"> | string
    namaLengkap?: StringWithAggregatesFilter<"Dosen"> | string
    prodiId?: StringWithAggregatesFilter<"Dosen"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Dosen"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Dosen"> | Date | string
  }

  export type MahasiswaWhereInput = {
    AND?: MahasiswaWhereInput | MahasiswaWhereInput[]
    OR?: MahasiswaWhereInput[]
    NOT?: MahasiswaWhereInput | MahasiswaWhereInput[]
    id?: StringFilter<"Mahasiswa"> | string
    nim?: StringFilter<"Mahasiswa"> | string
    namaLengkap?: StringFilter<"Mahasiswa"> | string
    angkatan?: IntFilter<"Mahasiswa"> | number
    status?: EnumStatusMhsFilter<"Mahasiswa"> | $Enums.StatusMhs
    prodiId?: StringFilter<"Mahasiswa"> | string
    dosenWaliId?: StringNullableFilter<"Mahasiswa"> | string | null
    createdAt?: DateTimeFilter<"Mahasiswa"> | Date | string
    updatedAt?: DateTimeFilter<"Mahasiswa"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    dosenWali?: XOR<DosenNullableScalarRelationFilter, DosenWhereInput> | null
  }

  export type MahasiswaOrderByWithRelationInput = {
    id?: SortOrder
    nim?: SortOrder
    namaLengkap?: SortOrder
    angkatan?: SortOrder
    status?: SortOrder
    prodiId?: SortOrder
    dosenWaliId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    programStudi?: ProgramStudiOrderByWithRelationInput
    dosenWali?: DosenOrderByWithRelationInput
  }

  export type MahasiswaWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nim?: string
    AND?: MahasiswaWhereInput | MahasiswaWhereInput[]
    OR?: MahasiswaWhereInput[]
    NOT?: MahasiswaWhereInput | MahasiswaWhereInput[]
    namaLengkap?: StringFilter<"Mahasiswa"> | string
    angkatan?: IntFilter<"Mahasiswa"> | number
    status?: EnumStatusMhsFilter<"Mahasiswa"> | $Enums.StatusMhs
    prodiId?: StringFilter<"Mahasiswa"> | string
    dosenWaliId?: StringNullableFilter<"Mahasiswa"> | string | null
    createdAt?: DateTimeFilter<"Mahasiswa"> | Date | string
    updatedAt?: DateTimeFilter<"Mahasiswa"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    dosenWali?: XOR<DosenNullableScalarRelationFilter, DosenWhereInput> | null
  }, "id" | "nim">

  export type MahasiswaOrderByWithAggregationInput = {
    id?: SortOrder
    nim?: SortOrder
    namaLengkap?: SortOrder
    angkatan?: SortOrder
    status?: SortOrder
    prodiId?: SortOrder
    dosenWaliId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MahasiswaCountOrderByAggregateInput
    _avg?: MahasiswaAvgOrderByAggregateInput
    _max?: MahasiswaMaxOrderByAggregateInput
    _min?: MahasiswaMinOrderByAggregateInput
    _sum?: MahasiswaSumOrderByAggregateInput
  }

  export type MahasiswaScalarWhereWithAggregatesInput = {
    AND?: MahasiswaScalarWhereWithAggregatesInput | MahasiswaScalarWhereWithAggregatesInput[]
    OR?: MahasiswaScalarWhereWithAggregatesInput[]
    NOT?: MahasiswaScalarWhereWithAggregatesInput | MahasiswaScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Mahasiswa"> | string
    nim?: StringWithAggregatesFilter<"Mahasiswa"> | string
    namaLengkap?: StringWithAggregatesFilter<"Mahasiswa"> | string
    angkatan?: IntWithAggregatesFilter<"Mahasiswa"> | number
    status?: EnumStatusMhsWithAggregatesFilter<"Mahasiswa"> | $Enums.StatusMhs
    prodiId?: StringWithAggregatesFilter<"Mahasiswa"> | string
    dosenWaliId?: StringNullableWithAggregatesFilter<"Mahasiswa"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Mahasiswa"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Mahasiswa"> | Date | string
  }

  export type MataKuliahWhereInput = {
    AND?: MataKuliahWhereInput | MataKuliahWhereInput[]
    OR?: MataKuliahWhereInput[]
    NOT?: MataKuliahWhereInput | MataKuliahWhereInput[]
    id?: StringFilter<"MataKuliah"> | string
    kode?: StringFilter<"MataKuliah"> | string
    nama?: StringFilter<"MataKuliah"> | string
    sks?: IntFilter<"MataKuliah"> | number
    semester?: IntFilter<"MataKuliah"> | number
    prodiId?: StringFilter<"MataKuliah"> | string
    createdAt?: DateTimeFilter<"MataKuliah"> | Date | string
    updatedAt?: DateTimeFilter<"MataKuliah"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    prasyaratUntuk?: PrasyaratMataKuliahListRelationFilter
    prasyaratDari?: PrasyaratMataKuliahListRelationFilter
  }

  export type MataKuliahOrderByWithRelationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    sks?: SortOrder
    semester?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    programStudi?: ProgramStudiOrderByWithRelationInput
    prasyaratUntuk?: PrasyaratMataKuliahOrderByRelationAggregateInput
    prasyaratDari?: PrasyaratMataKuliahOrderByRelationAggregateInput
  }

  export type MataKuliahWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kode?: string
    AND?: MataKuliahWhereInput | MataKuliahWhereInput[]
    OR?: MataKuliahWhereInput[]
    NOT?: MataKuliahWhereInput | MataKuliahWhereInput[]
    nama?: StringFilter<"MataKuliah"> | string
    sks?: IntFilter<"MataKuliah"> | number
    semester?: IntFilter<"MataKuliah"> | number
    prodiId?: StringFilter<"MataKuliah"> | string
    createdAt?: DateTimeFilter<"MataKuliah"> | Date | string
    updatedAt?: DateTimeFilter<"MataKuliah"> | Date | string
    programStudi?: XOR<ProgramStudiScalarRelationFilter, ProgramStudiWhereInput>
    prasyaratUntuk?: PrasyaratMataKuliahListRelationFilter
    prasyaratDari?: PrasyaratMataKuliahListRelationFilter
  }, "id" | "kode">

  export type MataKuliahOrderByWithAggregationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    sks?: SortOrder
    semester?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MataKuliahCountOrderByAggregateInput
    _avg?: MataKuliahAvgOrderByAggregateInput
    _max?: MataKuliahMaxOrderByAggregateInput
    _min?: MataKuliahMinOrderByAggregateInput
    _sum?: MataKuliahSumOrderByAggregateInput
  }

  export type MataKuliahScalarWhereWithAggregatesInput = {
    AND?: MataKuliahScalarWhereWithAggregatesInput | MataKuliahScalarWhereWithAggregatesInput[]
    OR?: MataKuliahScalarWhereWithAggregatesInput[]
    NOT?: MataKuliahScalarWhereWithAggregatesInput | MataKuliahScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MataKuliah"> | string
    kode?: StringWithAggregatesFilter<"MataKuliah"> | string
    nama?: StringWithAggregatesFilter<"MataKuliah"> | string
    sks?: IntWithAggregatesFilter<"MataKuliah"> | number
    semester?: IntWithAggregatesFilter<"MataKuliah"> | number
    prodiId?: StringWithAggregatesFilter<"MataKuliah"> | string
    createdAt?: DateTimeWithAggregatesFilter<"MataKuliah"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MataKuliah"> | Date | string
  }

  export type PrasyaratMataKuliahWhereInput = {
    AND?: PrasyaratMataKuliahWhereInput | PrasyaratMataKuliahWhereInput[]
    OR?: PrasyaratMataKuliahWhereInput[]
    NOT?: PrasyaratMataKuliahWhereInput | PrasyaratMataKuliahWhereInput[]
    mataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
    syaratMataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
    mataKuliah?: XOR<MataKuliahScalarRelationFilter, MataKuliahWhereInput>
    syaratMataKuliah?: XOR<MataKuliahScalarRelationFilter, MataKuliahWhereInput>
  }

  export type PrasyaratMataKuliahOrderByWithRelationInput = {
    mataKuliahId?: SortOrder
    syaratMataKuliahId?: SortOrder
    mataKuliah?: MataKuliahOrderByWithRelationInput
    syaratMataKuliah?: MataKuliahOrderByWithRelationInput
  }

  export type PrasyaratMataKuliahWhereUniqueInput = Prisma.AtLeast<{
    mataKuliahId_syaratMataKuliahId?: PrasyaratMataKuliahMataKuliahIdSyaratMataKuliahIdCompoundUniqueInput
    AND?: PrasyaratMataKuliahWhereInput | PrasyaratMataKuliahWhereInput[]
    OR?: PrasyaratMataKuliahWhereInput[]
    NOT?: PrasyaratMataKuliahWhereInput | PrasyaratMataKuliahWhereInput[]
    mataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
    syaratMataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
    mataKuliah?: XOR<MataKuliahScalarRelationFilter, MataKuliahWhereInput>
    syaratMataKuliah?: XOR<MataKuliahScalarRelationFilter, MataKuliahWhereInput>
  }, "mataKuliahId_syaratMataKuliahId">

  export type PrasyaratMataKuliahOrderByWithAggregationInput = {
    mataKuliahId?: SortOrder
    syaratMataKuliahId?: SortOrder
    _count?: PrasyaratMataKuliahCountOrderByAggregateInput
    _max?: PrasyaratMataKuliahMaxOrderByAggregateInput
    _min?: PrasyaratMataKuliahMinOrderByAggregateInput
  }

  export type PrasyaratMataKuliahScalarWhereWithAggregatesInput = {
    AND?: PrasyaratMataKuliahScalarWhereWithAggregatesInput | PrasyaratMataKuliahScalarWhereWithAggregatesInput[]
    OR?: PrasyaratMataKuliahScalarWhereWithAggregatesInput[]
    NOT?: PrasyaratMataKuliahScalarWhereWithAggregatesInput | PrasyaratMataKuliahScalarWhereWithAggregatesInput[]
    mataKuliahId?: StringWithAggregatesFilter<"PrasyaratMataKuliah"> | string
    syaratMataKuliahId?: StringWithAggregatesFilter<"PrasyaratMataKuliah"> | string
  }

  export type FakultasCreateInput = {
    id?: string
    kode: string
    nama: string
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi?: ProgramStudiCreateNestedManyWithoutFakultasInput
  }

  export type FakultasUncheckedCreateInput = {
    id?: string
    kode: string
    nama: string
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi?: ProgramStudiUncheckedCreateNestedManyWithoutFakultasInput
  }

  export type FakultasUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateManyWithoutFakultasNestedInput
  }

  export type FakultasUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUncheckedUpdateManyWithoutFakultasNestedInput
  }

  export type FakultasCreateManyInput = {
    id?: string
    kode: string
    nama: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FakultasUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakultasUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramStudiCreateInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fakultas: FakultasCreateNestedOneWithoutProgramStudiInput
    mahasiswa?: MahasiswaCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUncheckedCreateInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswa?: MahasiswaUncheckedCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahUncheckedCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenUncheckedCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fakultas?: FakultasUpdateOneRequiredWithoutProgramStudiNestedInput
    mahasiswa?: MahasiswaUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    fakultasId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswa?: MahasiswaUncheckedUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUncheckedUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUncheckedUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiCreateManyInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramStudiUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramStudiUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    fakultasId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DosenCreateInput = {
    id?: string
    nidn: string
    namaLengkap: string
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutDosenInput
    mahasiswaWali?: MahasiswaCreateNestedManyWithoutDosenWaliInput
  }

  export type DosenUncheckedCreateInput = {
    id?: string
    nidn: string
    namaLengkap: string
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswaWali?: MahasiswaUncheckedCreateNestedManyWithoutDosenWaliInput
  }

  export type DosenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutDosenNestedInput
    mahasiswaWali?: MahasiswaUpdateManyWithoutDosenWaliNestedInput
  }

  export type DosenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswaWali?: MahasiswaUncheckedUpdateManyWithoutDosenWaliNestedInput
  }

  export type DosenCreateManyInput = {
    id?: string
    nidn: string
    namaLengkap: string
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DosenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DosenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaCreateInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutMahasiswaInput
    dosenWali?: DosenCreateNestedOneWithoutMahasiswaWaliInput
  }

  export type MahasiswaUncheckedCreateInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    prodiId: string
    dosenWaliId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutMahasiswaNestedInput
    dosenWali?: DosenUpdateOneWithoutMahasiswaWaliNestedInput
  }

  export type MahasiswaUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    prodiId?: StringFieldUpdateOperationsInput | string
    dosenWaliId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaCreateManyInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    prodiId: string
    dosenWaliId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    prodiId?: StringFieldUpdateOperationsInput | string
    dosenWaliId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MataKuliahCreateInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutMataKuliahInput
    prasyaratUntuk?: PrasyaratMataKuliahCreateNestedManyWithoutMataKuliahInput
    prasyaratDari?: PrasyaratMataKuliahCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahUncheckedCreateInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutMataKuliahInput
    prasyaratDari?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutMataKuliahNestedInput
    prasyaratUntuk?: PrasyaratMataKuliahUpdateManyWithoutMataKuliahNestedInput
    prasyaratDari?: PrasyaratMataKuliahUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahNestedInput
    prasyaratDari?: PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahCreateManyInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MataKuliahUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MataKuliahUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrasyaratMataKuliahCreateInput = {
    mataKuliah: MataKuliahCreateNestedOneWithoutPrasyaratUntukInput
    syaratMataKuliah: MataKuliahCreateNestedOneWithoutPrasyaratDariInput
  }

  export type PrasyaratMataKuliahUncheckedCreateInput = {
    mataKuliahId: string
    syaratMataKuliahId: string
  }

  export type PrasyaratMataKuliahUpdateInput = {
    mataKuliah?: MataKuliahUpdateOneRequiredWithoutPrasyaratUntukNestedInput
    syaratMataKuliah?: MataKuliahUpdateOneRequiredWithoutPrasyaratDariNestedInput
  }

  export type PrasyaratMataKuliahUncheckedUpdateInput = {
    mataKuliahId?: StringFieldUpdateOperationsInput | string
    syaratMataKuliahId?: StringFieldUpdateOperationsInput | string
  }

  export type PrasyaratMataKuliahCreateManyInput = {
    mataKuliahId: string
    syaratMataKuliahId: string
  }

  export type PrasyaratMataKuliahUpdateManyMutationInput = {

  }

  export type PrasyaratMataKuliahUncheckedUpdateManyInput = {
    mataKuliahId?: StringFieldUpdateOperationsInput | string
    syaratMataKuliahId?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ProgramStudiListRelationFilter = {
    every?: ProgramStudiWhereInput
    some?: ProgramStudiWhereInput
    none?: ProgramStudiWhereInput
  }

  export type ProgramStudiOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FakultasCountOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FakultasMaxOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FakultasMinOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FakultasScalarRelationFilter = {
    is?: FakultasWhereInput
    isNot?: FakultasWhereInput
  }

  export type MahasiswaListRelationFilter = {
    every?: MahasiswaWhereInput
    some?: MahasiswaWhereInput
    none?: MahasiswaWhereInput
  }

  export type MataKuliahListRelationFilter = {
    every?: MataKuliahWhereInput
    some?: MataKuliahWhereInput
    none?: MataKuliahWhereInput
  }

  export type DosenListRelationFilter = {
    every?: DosenWhereInput
    some?: DosenWhereInput
    none?: DosenWhereInput
  }

  export type MahasiswaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MataKuliahOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DosenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProgramStudiCountOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    jenjang?: SortOrder
    fakultasId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramStudiMaxOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    jenjang?: SortOrder
    fakultasId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramStudiMinOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    jenjang?: SortOrder
    fakultasId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramStudiScalarRelationFilter = {
    is?: ProgramStudiWhereInput
    isNot?: ProgramStudiWhereInput
  }

  export type DosenCountOrderByAggregateInput = {
    id?: SortOrder
    nidn?: SortOrder
    namaLengkap?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DosenMaxOrderByAggregateInput = {
    id?: SortOrder
    nidn?: SortOrder
    namaLengkap?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DosenMinOrderByAggregateInput = {
    id?: SortOrder
    nidn?: SortOrder
    namaLengkap?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumStatusMhsFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMhs | EnumStatusMhsFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMhsFilter<$PrismaModel> | $Enums.StatusMhs
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DosenNullableScalarRelationFilter = {
    is?: DosenWhereInput | null
    isNot?: DosenWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type MahasiswaCountOrderByAggregateInput = {
    id?: SortOrder
    nim?: SortOrder
    namaLengkap?: SortOrder
    angkatan?: SortOrder
    status?: SortOrder
    prodiId?: SortOrder
    dosenWaliId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MahasiswaAvgOrderByAggregateInput = {
    angkatan?: SortOrder
  }

  export type MahasiswaMaxOrderByAggregateInput = {
    id?: SortOrder
    nim?: SortOrder
    namaLengkap?: SortOrder
    angkatan?: SortOrder
    status?: SortOrder
    prodiId?: SortOrder
    dosenWaliId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MahasiswaMinOrderByAggregateInput = {
    id?: SortOrder
    nim?: SortOrder
    namaLengkap?: SortOrder
    angkatan?: SortOrder
    status?: SortOrder
    prodiId?: SortOrder
    dosenWaliId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MahasiswaSumOrderByAggregateInput = {
    angkatan?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumStatusMhsWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMhs | EnumStatusMhsFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMhsWithAggregatesFilter<$PrismaModel> | $Enums.StatusMhs
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusMhsFilter<$PrismaModel>
    _max?: NestedEnumStatusMhsFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type PrasyaratMataKuliahListRelationFilter = {
    every?: PrasyaratMataKuliahWhereInput
    some?: PrasyaratMataKuliahWhereInput
    none?: PrasyaratMataKuliahWhereInput
  }

  export type PrasyaratMataKuliahOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MataKuliahCountOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    sks?: SortOrder
    semester?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MataKuliahAvgOrderByAggregateInput = {
    sks?: SortOrder
    semester?: SortOrder
  }

  export type MataKuliahMaxOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    sks?: SortOrder
    semester?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MataKuliahMinOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    sks?: SortOrder
    semester?: SortOrder
    prodiId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MataKuliahSumOrderByAggregateInput = {
    sks?: SortOrder
    semester?: SortOrder
  }

  export type MataKuliahScalarRelationFilter = {
    is?: MataKuliahWhereInput
    isNot?: MataKuliahWhereInput
  }

  export type PrasyaratMataKuliahMataKuliahIdSyaratMataKuliahIdCompoundUniqueInput = {
    mataKuliahId: string
    syaratMataKuliahId: string
  }

  export type PrasyaratMataKuliahCountOrderByAggregateInput = {
    mataKuliahId?: SortOrder
    syaratMataKuliahId?: SortOrder
  }

  export type PrasyaratMataKuliahMaxOrderByAggregateInput = {
    mataKuliahId?: SortOrder
    syaratMataKuliahId?: SortOrder
  }

  export type PrasyaratMataKuliahMinOrderByAggregateInput = {
    mataKuliahId?: SortOrder
    syaratMataKuliahId?: SortOrder
  }

  export type ProgramStudiCreateNestedManyWithoutFakultasInput = {
    create?: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput> | ProgramStudiCreateWithoutFakultasInput[] | ProgramStudiUncheckedCreateWithoutFakultasInput[]
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutFakultasInput | ProgramStudiCreateOrConnectWithoutFakultasInput[]
    createMany?: ProgramStudiCreateManyFakultasInputEnvelope
    connect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
  }

  export type ProgramStudiUncheckedCreateNestedManyWithoutFakultasInput = {
    create?: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput> | ProgramStudiCreateWithoutFakultasInput[] | ProgramStudiUncheckedCreateWithoutFakultasInput[]
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutFakultasInput | ProgramStudiCreateOrConnectWithoutFakultasInput[]
    createMany?: ProgramStudiCreateManyFakultasInputEnvelope
    connect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ProgramStudiUpdateManyWithoutFakultasNestedInput = {
    create?: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput> | ProgramStudiCreateWithoutFakultasInput[] | ProgramStudiUncheckedCreateWithoutFakultasInput[]
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutFakultasInput | ProgramStudiCreateOrConnectWithoutFakultasInput[]
    upsert?: ProgramStudiUpsertWithWhereUniqueWithoutFakultasInput | ProgramStudiUpsertWithWhereUniqueWithoutFakultasInput[]
    createMany?: ProgramStudiCreateManyFakultasInputEnvelope
    set?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    disconnect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    delete?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    connect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    update?: ProgramStudiUpdateWithWhereUniqueWithoutFakultasInput | ProgramStudiUpdateWithWhereUniqueWithoutFakultasInput[]
    updateMany?: ProgramStudiUpdateManyWithWhereWithoutFakultasInput | ProgramStudiUpdateManyWithWhereWithoutFakultasInput[]
    deleteMany?: ProgramStudiScalarWhereInput | ProgramStudiScalarWhereInput[]
  }

  export type ProgramStudiUncheckedUpdateManyWithoutFakultasNestedInput = {
    create?: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput> | ProgramStudiCreateWithoutFakultasInput[] | ProgramStudiUncheckedCreateWithoutFakultasInput[]
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutFakultasInput | ProgramStudiCreateOrConnectWithoutFakultasInput[]
    upsert?: ProgramStudiUpsertWithWhereUniqueWithoutFakultasInput | ProgramStudiUpsertWithWhereUniqueWithoutFakultasInput[]
    createMany?: ProgramStudiCreateManyFakultasInputEnvelope
    set?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    disconnect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    delete?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    connect?: ProgramStudiWhereUniqueInput | ProgramStudiWhereUniqueInput[]
    update?: ProgramStudiUpdateWithWhereUniqueWithoutFakultasInput | ProgramStudiUpdateWithWhereUniqueWithoutFakultasInput[]
    updateMany?: ProgramStudiUpdateManyWithWhereWithoutFakultasInput | ProgramStudiUpdateManyWithWhereWithoutFakultasInput[]
    deleteMany?: ProgramStudiScalarWhereInput | ProgramStudiScalarWhereInput[]
  }

  export type FakultasCreateNestedOneWithoutProgramStudiInput = {
    create?: XOR<FakultasCreateWithoutProgramStudiInput, FakultasUncheckedCreateWithoutProgramStudiInput>
    connectOrCreate?: FakultasCreateOrConnectWithoutProgramStudiInput
    connect?: FakultasWhereUniqueInput
  }

  export type MahasiswaCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput> | MahasiswaCreateWithoutProgramStudiInput[] | MahasiswaUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutProgramStudiInput | MahasiswaCreateOrConnectWithoutProgramStudiInput[]
    createMany?: MahasiswaCreateManyProgramStudiInputEnvelope
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
  }

  export type MataKuliahCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput> | MataKuliahCreateWithoutProgramStudiInput[] | MataKuliahUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MataKuliahCreateOrConnectWithoutProgramStudiInput | MataKuliahCreateOrConnectWithoutProgramStudiInput[]
    createMany?: MataKuliahCreateManyProgramStudiInputEnvelope
    connect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
  }

  export type DosenCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput> | DosenCreateWithoutProgramStudiInput[] | DosenUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: DosenCreateOrConnectWithoutProgramStudiInput | DosenCreateOrConnectWithoutProgramStudiInput[]
    createMany?: DosenCreateManyProgramStudiInputEnvelope
    connect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
  }

  export type MahasiswaUncheckedCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput> | MahasiswaCreateWithoutProgramStudiInput[] | MahasiswaUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutProgramStudiInput | MahasiswaCreateOrConnectWithoutProgramStudiInput[]
    createMany?: MahasiswaCreateManyProgramStudiInputEnvelope
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
  }

  export type MataKuliahUncheckedCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput> | MataKuliahCreateWithoutProgramStudiInput[] | MataKuliahUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MataKuliahCreateOrConnectWithoutProgramStudiInput | MataKuliahCreateOrConnectWithoutProgramStudiInput[]
    createMany?: MataKuliahCreateManyProgramStudiInputEnvelope
    connect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
  }

  export type DosenUncheckedCreateNestedManyWithoutProgramStudiInput = {
    create?: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput> | DosenCreateWithoutProgramStudiInput[] | DosenUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: DosenCreateOrConnectWithoutProgramStudiInput | DosenCreateOrConnectWithoutProgramStudiInput[]
    createMany?: DosenCreateManyProgramStudiInputEnvelope
    connect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
  }

  export type FakultasUpdateOneRequiredWithoutProgramStudiNestedInput = {
    create?: XOR<FakultasCreateWithoutProgramStudiInput, FakultasUncheckedCreateWithoutProgramStudiInput>
    connectOrCreate?: FakultasCreateOrConnectWithoutProgramStudiInput
    upsert?: FakultasUpsertWithoutProgramStudiInput
    connect?: FakultasWhereUniqueInput
    update?: XOR<XOR<FakultasUpdateToOneWithWhereWithoutProgramStudiInput, FakultasUpdateWithoutProgramStudiInput>, FakultasUncheckedUpdateWithoutProgramStudiInput>
  }

  export type MahasiswaUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput> | MahasiswaCreateWithoutProgramStudiInput[] | MahasiswaUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutProgramStudiInput | MahasiswaCreateOrConnectWithoutProgramStudiInput[]
    upsert?: MahasiswaUpsertWithWhereUniqueWithoutProgramStudiInput | MahasiswaUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: MahasiswaCreateManyProgramStudiInputEnvelope
    set?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    disconnect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    delete?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    update?: MahasiswaUpdateWithWhereUniqueWithoutProgramStudiInput | MahasiswaUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: MahasiswaUpdateManyWithWhereWithoutProgramStudiInput | MahasiswaUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
  }

  export type MataKuliahUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput> | MataKuliahCreateWithoutProgramStudiInput[] | MataKuliahUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MataKuliahCreateOrConnectWithoutProgramStudiInput | MataKuliahCreateOrConnectWithoutProgramStudiInput[]
    upsert?: MataKuliahUpsertWithWhereUniqueWithoutProgramStudiInput | MataKuliahUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: MataKuliahCreateManyProgramStudiInputEnvelope
    set?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    disconnect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    delete?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    connect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    update?: MataKuliahUpdateWithWhereUniqueWithoutProgramStudiInput | MataKuliahUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: MataKuliahUpdateManyWithWhereWithoutProgramStudiInput | MataKuliahUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: MataKuliahScalarWhereInput | MataKuliahScalarWhereInput[]
  }

  export type DosenUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput> | DosenCreateWithoutProgramStudiInput[] | DosenUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: DosenCreateOrConnectWithoutProgramStudiInput | DosenCreateOrConnectWithoutProgramStudiInput[]
    upsert?: DosenUpsertWithWhereUniqueWithoutProgramStudiInput | DosenUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: DosenCreateManyProgramStudiInputEnvelope
    set?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    disconnect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    delete?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    connect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    update?: DosenUpdateWithWhereUniqueWithoutProgramStudiInput | DosenUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: DosenUpdateManyWithWhereWithoutProgramStudiInput | DosenUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: DosenScalarWhereInput | DosenScalarWhereInput[]
  }

  export type MahasiswaUncheckedUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput> | MahasiswaCreateWithoutProgramStudiInput[] | MahasiswaUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutProgramStudiInput | MahasiswaCreateOrConnectWithoutProgramStudiInput[]
    upsert?: MahasiswaUpsertWithWhereUniqueWithoutProgramStudiInput | MahasiswaUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: MahasiswaCreateManyProgramStudiInputEnvelope
    set?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    disconnect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    delete?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    update?: MahasiswaUpdateWithWhereUniqueWithoutProgramStudiInput | MahasiswaUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: MahasiswaUpdateManyWithWhereWithoutProgramStudiInput | MahasiswaUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
  }

  export type MataKuliahUncheckedUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput> | MataKuliahCreateWithoutProgramStudiInput[] | MataKuliahUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: MataKuliahCreateOrConnectWithoutProgramStudiInput | MataKuliahCreateOrConnectWithoutProgramStudiInput[]
    upsert?: MataKuliahUpsertWithWhereUniqueWithoutProgramStudiInput | MataKuliahUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: MataKuliahCreateManyProgramStudiInputEnvelope
    set?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    disconnect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    delete?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    connect?: MataKuliahWhereUniqueInput | MataKuliahWhereUniqueInput[]
    update?: MataKuliahUpdateWithWhereUniqueWithoutProgramStudiInput | MataKuliahUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: MataKuliahUpdateManyWithWhereWithoutProgramStudiInput | MataKuliahUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: MataKuliahScalarWhereInput | MataKuliahScalarWhereInput[]
  }

  export type DosenUncheckedUpdateManyWithoutProgramStudiNestedInput = {
    create?: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput> | DosenCreateWithoutProgramStudiInput[] | DosenUncheckedCreateWithoutProgramStudiInput[]
    connectOrCreate?: DosenCreateOrConnectWithoutProgramStudiInput | DosenCreateOrConnectWithoutProgramStudiInput[]
    upsert?: DosenUpsertWithWhereUniqueWithoutProgramStudiInput | DosenUpsertWithWhereUniqueWithoutProgramStudiInput[]
    createMany?: DosenCreateManyProgramStudiInputEnvelope
    set?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    disconnect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    delete?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    connect?: DosenWhereUniqueInput | DosenWhereUniqueInput[]
    update?: DosenUpdateWithWhereUniqueWithoutProgramStudiInput | DosenUpdateWithWhereUniqueWithoutProgramStudiInput[]
    updateMany?: DosenUpdateManyWithWhereWithoutProgramStudiInput | DosenUpdateManyWithWhereWithoutProgramStudiInput[]
    deleteMany?: DosenScalarWhereInput | DosenScalarWhereInput[]
  }

  export type ProgramStudiCreateNestedOneWithoutDosenInput = {
    create?: XOR<ProgramStudiCreateWithoutDosenInput, ProgramStudiUncheckedCreateWithoutDosenInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutDosenInput
    connect?: ProgramStudiWhereUniqueInput
  }

  export type MahasiswaCreateNestedManyWithoutDosenWaliInput = {
    create?: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput> | MahasiswaCreateWithoutDosenWaliInput[] | MahasiswaUncheckedCreateWithoutDosenWaliInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutDosenWaliInput | MahasiswaCreateOrConnectWithoutDosenWaliInput[]
    createMany?: MahasiswaCreateManyDosenWaliInputEnvelope
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
  }

  export type MahasiswaUncheckedCreateNestedManyWithoutDosenWaliInput = {
    create?: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput> | MahasiswaCreateWithoutDosenWaliInput[] | MahasiswaUncheckedCreateWithoutDosenWaliInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutDosenWaliInput | MahasiswaCreateOrConnectWithoutDosenWaliInput[]
    createMany?: MahasiswaCreateManyDosenWaliInputEnvelope
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
  }

  export type ProgramStudiUpdateOneRequiredWithoutDosenNestedInput = {
    create?: XOR<ProgramStudiCreateWithoutDosenInput, ProgramStudiUncheckedCreateWithoutDosenInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutDosenInput
    upsert?: ProgramStudiUpsertWithoutDosenInput
    connect?: ProgramStudiWhereUniqueInput
    update?: XOR<XOR<ProgramStudiUpdateToOneWithWhereWithoutDosenInput, ProgramStudiUpdateWithoutDosenInput>, ProgramStudiUncheckedUpdateWithoutDosenInput>
  }

  export type MahasiswaUpdateManyWithoutDosenWaliNestedInput = {
    create?: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput> | MahasiswaCreateWithoutDosenWaliInput[] | MahasiswaUncheckedCreateWithoutDosenWaliInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutDosenWaliInput | MahasiswaCreateOrConnectWithoutDosenWaliInput[]
    upsert?: MahasiswaUpsertWithWhereUniqueWithoutDosenWaliInput | MahasiswaUpsertWithWhereUniqueWithoutDosenWaliInput[]
    createMany?: MahasiswaCreateManyDosenWaliInputEnvelope
    set?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    disconnect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    delete?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    update?: MahasiswaUpdateWithWhereUniqueWithoutDosenWaliInput | MahasiswaUpdateWithWhereUniqueWithoutDosenWaliInput[]
    updateMany?: MahasiswaUpdateManyWithWhereWithoutDosenWaliInput | MahasiswaUpdateManyWithWhereWithoutDosenWaliInput[]
    deleteMany?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
  }

  export type MahasiswaUncheckedUpdateManyWithoutDosenWaliNestedInput = {
    create?: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput> | MahasiswaCreateWithoutDosenWaliInput[] | MahasiswaUncheckedCreateWithoutDosenWaliInput[]
    connectOrCreate?: MahasiswaCreateOrConnectWithoutDosenWaliInput | MahasiswaCreateOrConnectWithoutDosenWaliInput[]
    upsert?: MahasiswaUpsertWithWhereUniqueWithoutDosenWaliInput | MahasiswaUpsertWithWhereUniqueWithoutDosenWaliInput[]
    createMany?: MahasiswaCreateManyDosenWaliInputEnvelope
    set?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    disconnect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    delete?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    connect?: MahasiswaWhereUniqueInput | MahasiswaWhereUniqueInput[]
    update?: MahasiswaUpdateWithWhereUniqueWithoutDosenWaliInput | MahasiswaUpdateWithWhereUniqueWithoutDosenWaliInput[]
    updateMany?: MahasiswaUpdateManyWithWhereWithoutDosenWaliInput | MahasiswaUpdateManyWithWhereWithoutDosenWaliInput[]
    deleteMany?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
  }

  export type ProgramStudiCreateNestedOneWithoutMahasiswaInput = {
    create?: XOR<ProgramStudiCreateWithoutMahasiswaInput, ProgramStudiUncheckedCreateWithoutMahasiswaInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutMahasiswaInput
    connect?: ProgramStudiWhereUniqueInput
  }

  export type DosenCreateNestedOneWithoutMahasiswaWaliInput = {
    create?: XOR<DosenCreateWithoutMahasiswaWaliInput, DosenUncheckedCreateWithoutMahasiswaWaliInput>
    connectOrCreate?: DosenCreateOrConnectWithoutMahasiswaWaliInput
    connect?: DosenWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStatusMhsFieldUpdateOperationsInput = {
    set?: $Enums.StatusMhs
  }

  export type ProgramStudiUpdateOneRequiredWithoutMahasiswaNestedInput = {
    create?: XOR<ProgramStudiCreateWithoutMahasiswaInput, ProgramStudiUncheckedCreateWithoutMahasiswaInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutMahasiswaInput
    upsert?: ProgramStudiUpsertWithoutMahasiswaInput
    connect?: ProgramStudiWhereUniqueInput
    update?: XOR<XOR<ProgramStudiUpdateToOneWithWhereWithoutMahasiswaInput, ProgramStudiUpdateWithoutMahasiswaInput>, ProgramStudiUncheckedUpdateWithoutMahasiswaInput>
  }

  export type DosenUpdateOneWithoutMahasiswaWaliNestedInput = {
    create?: XOR<DosenCreateWithoutMahasiswaWaliInput, DosenUncheckedCreateWithoutMahasiswaWaliInput>
    connectOrCreate?: DosenCreateOrConnectWithoutMahasiswaWaliInput
    upsert?: DosenUpsertWithoutMahasiswaWaliInput
    disconnect?: DosenWhereInput | boolean
    delete?: DosenWhereInput | boolean
    connect?: DosenWhereUniqueInput
    update?: XOR<XOR<DosenUpdateToOneWithWhereWithoutMahasiswaWaliInput, DosenUpdateWithoutMahasiswaWaliInput>, DosenUncheckedUpdateWithoutMahasiswaWaliInput>
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type ProgramStudiCreateNestedOneWithoutMataKuliahInput = {
    create?: XOR<ProgramStudiCreateWithoutMataKuliahInput, ProgramStudiUncheckedCreateWithoutMataKuliahInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutMataKuliahInput
    connect?: ProgramStudiWhereUniqueInput
  }

  export type PrasyaratMataKuliahCreateNestedManyWithoutMataKuliahInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput> | PrasyaratMataKuliahCreateWithoutMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManyMataKuliahInputEnvelope
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
  }

  export type PrasyaratMataKuliahCreateNestedManyWithoutSyaratMataKuliahInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput> | PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManySyaratMataKuliahInputEnvelope
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
  }

  export type PrasyaratMataKuliahUncheckedCreateNestedManyWithoutMataKuliahInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput> | PrasyaratMataKuliahCreateWithoutMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManyMataKuliahInputEnvelope
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
  }

  export type PrasyaratMataKuliahUncheckedCreateNestedManyWithoutSyaratMataKuliahInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput> | PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManySyaratMataKuliahInputEnvelope
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
  }

  export type ProgramStudiUpdateOneRequiredWithoutMataKuliahNestedInput = {
    create?: XOR<ProgramStudiCreateWithoutMataKuliahInput, ProgramStudiUncheckedCreateWithoutMataKuliahInput>
    connectOrCreate?: ProgramStudiCreateOrConnectWithoutMataKuliahInput
    upsert?: ProgramStudiUpsertWithoutMataKuliahInput
    connect?: ProgramStudiWhereUniqueInput
    update?: XOR<XOR<ProgramStudiUpdateToOneWithWhereWithoutMataKuliahInput, ProgramStudiUpdateWithoutMataKuliahInput>, ProgramStudiUncheckedUpdateWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahUpdateManyWithoutMataKuliahNestedInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput> | PrasyaratMataKuliahCreateWithoutMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput[]
    upsert?: PrasyaratMataKuliahUpsertWithWhereUniqueWithoutMataKuliahInput | PrasyaratMataKuliahUpsertWithWhereUniqueWithoutMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManyMataKuliahInputEnvelope
    set?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    disconnect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    delete?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    update?: PrasyaratMataKuliahUpdateWithWhereUniqueWithoutMataKuliahInput | PrasyaratMataKuliahUpdateWithWhereUniqueWithoutMataKuliahInput[]
    updateMany?: PrasyaratMataKuliahUpdateManyWithWhereWithoutMataKuliahInput | PrasyaratMataKuliahUpdateManyWithWhereWithoutMataKuliahInput[]
    deleteMany?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
  }

  export type PrasyaratMataKuliahUpdateManyWithoutSyaratMataKuliahNestedInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput> | PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput[]
    upsert?: PrasyaratMataKuliahUpsertWithWhereUniqueWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpsertWithWhereUniqueWithoutSyaratMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManySyaratMataKuliahInputEnvelope
    set?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    disconnect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    delete?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    update?: PrasyaratMataKuliahUpdateWithWhereUniqueWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpdateWithWhereUniqueWithoutSyaratMataKuliahInput[]
    updateMany?: PrasyaratMataKuliahUpdateManyWithWhereWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpdateManyWithWhereWithoutSyaratMataKuliahInput[]
    deleteMany?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
  }

  export type PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahNestedInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput> | PrasyaratMataKuliahCreateWithoutMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput[]
    upsert?: PrasyaratMataKuliahUpsertWithWhereUniqueWithoutMataKuliahInput | PrasyaratMataKuliahUpsertWithWhereUniqueWithoutMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManyMataKuliahInputEnvelope
    set?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    disconnect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    delete?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    update?: PrasyaratMataKuliahUpdateWithWhereUniqueWithoutMataKuliahInput | PrasyaratMataKuliahUpdateWithWhereUniqueWithoutMataKuliahInput[]
    updateMany?: PrasyaratMataKuliahUpdateManyWithWhereWithoutMataKuliahInput | PrasyaratMataKuliahUpdateManyWithWhereWithoutMataKuliahInput[]
    deleteMany?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
  }

  export type PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahNestedInput = {
    create?: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput> | PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput[] | PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput[]
    connectOrCreate?: PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput | PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput[]
    upsert?: PrasyaratMataKuliahUpsertWithWhereUniqueWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpsertWithWhereUniqueWithoutSyaratMataKuliahInput[]
    createMany?: PrasyaratMataKuliahCreateManySyaratMataKuliahInputEnvelope
    set?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    disconnect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    delete?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    connect?: PrasyaratMataKuliahWhereUniqueInput | PrasyaratMataKuliahWhereUniqueInput[]
    update?: PrasyaratMataKuliahUpdateWithWhereUniqueWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpdateWithWhereUniqueWithoutSyaratMataKuliahInput[]
    updateMany?: PrasyaratMataKuliahUpdateManyWithWhereWithoutSyaratMataKuliahInput | PrasyaratMataKuliahUpdateManyWithWhereWithoutSyaratMataKuliahInput[]
    deleteMany?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
  }

  export type MataKuliahCreateNestedOneWithoutPrasyaratUntukInput = {
    create?: XOR<MataKuliahCreateWithoutPrasyaratUntukInput, MataKuliahUncheckedCreateWithoutPrasyaratUntukInput>
    connectOrCreate?: MataKuliahCreateOrConnectWithoutPrasyaratUntukInput
    connect?: MataKuliahWhereUniqueInput
  }

  export type MataKuliahCreateNestedOneWithoutPrasyaratDariInput = {
    create?: XOR<MataKuliahCreateWithoutPrasyaratDariInput, MataKuliahUncheckedCreateWithoutPrasyaratDariInput>
    connectOrCreate?: MataKuliahCreateOrConnectWithoutPrasyaratDariInput
    connect?: MataKuliahWhereUniqueInput
  }

  export type MataKuliahUpdateOneRequiredWithoutPrasyaratUntukNestedInput = {
    create?: XOR<MataKuliahCreateWithoutPrasyaratUntukInput, MataKuliahUncheckedCreateWithoutPrasyaratUntukInput>
    connectOrCreate?: MataKuliahCreateOrConnectWithoutPrasyaratUntukInput
    upsert?: MataKuliahUpsertWithoutPrasyaratUntukInput
    connect?: MataKuliahWhereUniqueInput
    update?: XOR<XOR<MataKuliahUpdateToOneWithWhereWithoutPrasyaratUntukInput, MataKuliahUpdateWithoutPrasyaratUntukInput>, MataKuliahUncheckedUpdateWithoutPrasyaratUntukInput>
  }

  export type MataKuliahUpdateOneRequiredWithoutPrasyaratDariNestedInput = {
    create?: XOR<MataKuliahCreateWithoutPrasyaratDariInput, MataKuliahUncheckedCreateWithoutPrasyaratDariInput>
    connectOrCreate?: MataKuliahCreateOrConnectWithoutPrasyaratDariInput
    upsert?: MataKuliahUpsertWithoutPrasyaratDariInput
    connect?: MataKuliahWhereUniqueInput
    update?: XOR<XOR<MataKuliahUpdateToOneWithWhereWithoutPrasyaratDariInput, MataKuliahUpdateWithoutPrasyaratDariInput>, MataKuliahUncheckedUpdateWithoutPrasyaratDariInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumStatusMhsFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMhs | EnumStatusMhsFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMhsFilter<$PrismaModel> | $Enums.StatusMhs
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumStatusMhsWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMhs | EnumStatusMhsFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMhs[] | ListEnumStatusMhsFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMhsWithAggregatesFilter<$PrismaModel> | $Enums.StatusMhs
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusMhsFilter<$PrismaModel>
    _max?: NestedEnumStatusMhsFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ProgramStudiCreateWithoutFakultasInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswa?: MahasiswaCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUncheckedCreateWithoutFakultasInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswa?: MahasiswaUncheckedCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahUncheckedCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenUncheckedCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiCreateOrConnectWithoutFakultasInput = {
    where: ProgramStudiWhereUniqueInput
    create: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput>
  }

  export type ProgramStudiCreateManyFakultasInputEnvelope = {
    data: ProgramStudiCreateManyFakultasInput | ProgramStudiCreateManyFakultasInput[]
    skipDuplicates?: boolean
  }

  export type ProgramStudiUpsertWithWhereUniqueWithoutFakultasInput = {
    where: ProgramStudiWhereUniqueInput
    update: XOR<ProgramStudiUpdateWithoutFakultasInput, ProgramStudiUncheckedUpdateWithoutFakultasInput>
    create: XOR<ProgramStudiCreateWithoutFakultasInput, ProgramStudiUncheckedCreateWithoutFakultasInput>
  }

  export type ProgramStudiUpdateWithWhereUniqueWithoutFakultasInput = {
    where: ProgramStudiWhereUniqueInput
    data: XOR<ProgramStudiUpdateWithoutFakultasInput, ProgramStudiUncheckedUpdateWithoutFakultasInput>
  }

  export type ProgramStudiUpdateManyWithWhereWithoutFakultasInput = {
    where: ProgramStudiScalarWhereInput
    data: XOR<ProgramStudiUpdateManyMutationInput, ProgramStudiUncheckedUpdateManyWithoutFakultasInput>
  }

  export type ProgramStudiScalarWhereInput = {
    AND?: ProgramStudiScalarWhereInput | ProgramStudiScalarWhereInput[]
    OR?: ProgramStudiScalarWhereInput[]
    NOT?: ProgramStudiScalarWhereInput | ProgramStudiScalarWhereInput[]
    id?: StringFilter<"ProgramStudi"> | string
    kode?: StringFilter<"ProgramStudi"> | string
    nama?: StringFilter<"ProgramStudi"> | string
    jenjang?: StringFilter<"ProgramStudi"> | string
    fakultasId?: StringFilter<"ProgramStudi"> | string
    createdAt?: DateTimeFilter<"ProgramStudi"> | Date | string
    updatedAt?: DateTimeFilter<"ProgramStudi"> | Date | string
  }

  export type FakultasCreateWithoutProgramStudiInput = {
    id?: string
    kode: string
    nama: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FakultasUncheckedCreateWithoutProgramStudiInput = {
    id?: string
    kode: string
    nama: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FakultasCreateOrConnectWithoutProgramStudiInput = {
    where: FakultasWhereUniqueInput
    create: XOR<FakultasCreateWithoutProgramStudiInput, FakultasUncheckedCreateWithoutProgramStudiInput>
  }

  export type MahasiswaCreateWithoutProgramStudiInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    createdAt?: Date | string
    updatedAt?: Date | string
    dosenWali?: DosenCreateNestedOneWithoutMahasiswaWaliInput
  }

  export type MahasiswaUncheckedCreateWithoutProgramStudiInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    dosenWaliId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaCreateOrConnectWithoutProgramStudiInput = {
    where: MahasiswaWhereUniqueInput
    create: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput>
  }

  export type MahasiswaCreateManyProgramStudiInputEnvelope = {
    data: MahasiswaCreateManyProgramStudiInput | MahasiswaCreateManyProgramStudiInput[]
    skipDuplicates?: boolean
  }

  export type MataKuliahCreateWithoutProgramStudiInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
    prasyaratUntuk?: PrasyaratMataKuliahCreateNestedManyWithoutMataKuliahInput
    prasyaratDari?: PrasyaratMataKuliahCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahUncheckedCreateWithoutProgramStudiInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutMataKuliahInput
    prasyaratDari?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahCreateOrConnectWithoutProgramStudiInput = {
    where: MataKuliahWhereUniqueInput
    create: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput>
  }

  export type MataKuliahCreateManyProgramStudiInputEnvelope = {
    data: MataKuliahCreateManyProgramStudiInput | MataKuliahCreateManyProgramStudiInput[]
    skipDuplicates?: boolean
  }

  export type DosenCreateWithoutProgramStudiInput = {
    id?: string
    nidn: string
    namaLengkap: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswaWali?: MahasiswaCreateNestedManyWithoutDosenWaliInput
  }

  export type DosenUncheckedCreateWithoutProgramStudiInput = {
    id?: string
    nidn: string
    namaLengkap: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswaWali?: MahasiswaUncheckedCreateNestedManyWithoutDosenWaliInput
  }

  export type DosenCreateOrConnectWithoutProgramStudiInput = {
    where: DosenWhereUniqueInput
    create: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput>
  }

  export type DosenCreateManyProgramStudiInputEnvelope = {
    data: DosenCreateManyProgramStudiInput | DosenCreateManyProgramStudiInput[]
    skipDuplicates?: boolean
  }

  export type FakultasUpsertWithoutProgramStudiInput = {
    update: XOR<FakultasUpdateWithoutProgramStudiInput, FakultasUncheckedUpdateWithoutProgramStudiInput>
    create: XOR<FakultasCreateWithoutProgramStudiInput, FakultasUncheckedCreateWithoutProgramStudiInput>
    where?: FakultasWhereInput
  }

  export type FakultasUpdateToOneWithWhereWithoutProgramStudiInput = {
    where?: FakultasWhereInput
    data: XOR<FakultasUpdateWithoutProgramStudiInput, FakultasUncheckedUpdateWithoutProgramStudiInput>
  }

  export type FakultasUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FakultasUncheckedUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaUpsertWithWhereUniqueWithoutProgramStudiInput = {
    where: MahasiswaWhereUniqueInput
    update: XOR<MahasiswaUpdateWithoutProgramStudiInput, MahasiswaUncheckedUpdateWithoutProgramStudiInput>
    create: XOR<MahasiswaCreateWithoutProgramStudiInput, MahasiswaUncheckedCreateWithoutProgramStudiInput>
  }

  export type MahasiswaUpdateWithWhereUniqueWithoutProgramStudiInput = {
    where: MahasiswaWhereUniqueInput
    data: XOR<MahasiswaUpdateWithoutProgramStudiInput, MahasiswaUncheckedUpdateWithoutProgramStudiInput>
  }

  export type MahasiswaUpdateManyWithWhereWithoutProgramStudiInput = {
    where: MahasiswaScalarWhereInput
    data: XOR<MahasiswaUpdateManyMutationInput, MahasiswaUncheckedUpdateManyWithoutProgramStudiInput>
  }

  export type MahasiswaScalarWhereInput = {
    AND?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
    OR?: MahasiswaScalarWhereInput[]
    NOT?: MahasiswaScalarWhereInput | MahasiswaScalarWhereInput[]
    id?: StringFilter<"Mahasiswa"> | string
    nim?: StringFilter<"Mahasiswa"> | string
    namaLengkap?: StringFilter<"Mahasiswa"> | string
    angkatan?: IntFilter<"Mahasiswa"> | number
    status?: EnumStatusMhsFilter<"Mahasiswa"> | $Enums.StatusMhs
    prodiId?: StringFilter<"Mahasiswa"> | string
    dosenWaliId?: StringNullableFilter<"Mahasiswa"> | string | null
    createdAt?: DateTimeFilter<"Mahasiswa"> | Date | string
    updatedAt?: DateTimeFilter<"Mahasiswa"> | Date | string
  }

  export type MataKuliahUpsertWithWhereUniqueWithoutProgramStudiInput = {
    where: MataKuliahWhereUniqueInput
    update: XOR<MataKuliahUpdateWithoutProgramStudiInput, MataKuliahUncheckedUpdateWithoutProgramStudiInput>
    create: XOR<MataKuliahCreateWithoutProgramStudiInput, MataKuliahUncheckedCreateWithoutProgramStudiInput>
  }

  export type MataKuliahUpdateWithWhereUniqueWithoutProgramStudiInput = {
    where: MataKuliahWhereUniqueInput
    data: XOR<MataKuliahUpdateWithoutProgramStudiInput, MataKuliahUncheckedUpdateWithoutProgramStudiInput>
  }

  export type MataKuliahUpdateManyWithWhereWithoutProgramStudiInput = {
    where: MataKuliahScalarWhereInput
    data: XOR<MataKuliahUpdateManyMutationInput, MataKuliahUncheckedUpdateManyWithoutProgramStudiInput>
  }

  export type MataKuliahScalarWhereInput = {
    AND?: MataKuliahScalarWhereInput | MataKuliahScalarWhereInput[]
    OR?: MataKuliahScalarWhereInput[]
    NOT?: MataKuliahScalarWhereInput | MataKuliahScalarWhereInput[]
    id?: StringFilter<"MataKuliah"> | string
    kode?: StringFilter<"MataKuliah"> | string
    nama?: StringFilter<"MataKuliah"> | string
    sks?: IntFilter<"MataKuliah"> | number
    semester?: IntFilter<"MataKuliah"> | number
    prodiId?: StringFilter<"MataKuliah"> | string
    createdAt?: DateTimeFilter<"MataKuliah"> | Date | string
    updatedAt?: DateTimeFilter<"MataKuliah"> | Date | string
  }

  export type DosenUpsertWithWhereUniqueWithoutProgramStudiInput = {
    where: DosenWhereUniqueInput
    update: XOR<DosenUpdateWithoutProgramStudiInput, DosenUncheckedUpdateWithoutProgramStudiInput>
    create: XOR<DosenCreateWithoutProgramStudiInput, DosenUncheckedCreateWithoutProgramStudiInput>
  }

  export type DosenUpdateWithWhereUniqueWithoutProgramStudiInput = {
    where: DosenWhereUniqueInput
    data: XOR<DosenUpdateWithoutProgramStudiInput, DosenUncheckedUpdateWithoutProgramStudiInput>
  }

  export type DosenUpdateManyWithWhereWithoutProgramStudiInput = {
    where: DosenScalarWhereInput
    data: XOR<DosenUpdateManyMutationInput, DosenUncheckedUpdateManyWithoutProgramStudiInput>
  }

  export type DosenScalarWhereInput = {
    AND?: DosenScalarWhereInput | DosenScalarWhereInput[]
    OR?: DosenScalarWhereInput[]
    NOT?: DosenScalarWhereInput | DosenScalarWhereInput[]
    id?: StringFilter<"Dosen"> | string
    nidn?: StringFilter<"Dosen"> | string
    namaLengkap?: StringFilter<"Dosen"> | string
    prodiId?: StringFilter<"Dosen"> | string
    createdAt?: DateTimeFilter<"Dosen"> | Date | string
    updatedAt?: DateTimeFilter<"Dosen"> | Date | string
  }

  export type ProgramStudiCreateWithoutDosenInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fakultas: FakultasCreateNestedOneWithoutProgramStudiInput
    mahasiswa?: MahasiswaCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUncheckedCreateWithoutDosenInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswa?: MahasiswaUncheckedCreateNestedManyWithoutProgramStudiInput
    mataKuliah?: MataKuliahUncheckedCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiCreateOrConnectWithoutDosenInput = {
    where: ProgramStudiWhereUniqueInput
    create: XOR<ProgramStudiCreateWithoutDosenInput, ProgramStudiUncheckedCreateWithoutDosenInput>
  }

  export type MahasiswaCreateWithoutDosenWaliInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutMahasiswaInput
  }

  export type MahasiswaUncheckedCreateWithoutDosenWaliInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaCreateOrConnectWithoutDosenWaliInput = {
    where: MahasiswaWhereUniqueInput
    create: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput>
  }

  export type MahasiswaCreateManyDosenWaliInputEnvelope = {
    data: MahasiswaCreateManyDosenWaliInput | MahasiswaCreateManyDosenWaliInput[]
    skipDuplicates?: boolean
  }

  export type ProgramStudiUpsertWithoutDosenInput = {
    update: XOR<ProgramStudiUpdateWithoutDosenInput, ProgramStudiUncheckedUpdateWithoutDosenInput>
    create: XOR<ProgramStudiCreateWithoutDosenInput, ProgramStudiUncheckedCreateWithoutDosenInput>
    where?: ProgramStudiWhereInput
  }

  export type ProgramStudiUpdateToOneWithWhereWithoutDosenInput = {
    where?: ProgramStudiWhereInput
    data: XOR<ProgramStudiUpdateWithoutDosenInput, ProgramStudiUncheckedUpdateWithoutDosenInput>
  }

  export type ProgramStudiUpdateWithoutDosenInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fakultas?: FakultasUpdateOneRequiredWithoutProgramStudiNestedInput
    mahasiswa?: MahasiswaUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateWithoutDosenInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    fakultasId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswa?: MahasiswaUncheckedUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUncheckedUpdateManyWithoutProgramStudiNestedInput
  }

  export type MahasiswaUpsertWithWhereUniqueWithoutDosenWaliInput = {
    where: MahasiswaWhereUniqueInput
    update: XOR<MahasiswaUpdateWithoutDosenWaliInput, MahasiswaUncheckedUpdateWithoutDosenWaliInput>
    create: XOR<MahasiswaCreateWithoutDosenWaliInput, MahasiswaUncheckedCreateWithoutDosenWaliInput>
  }

  export type MahasiswaUpdateWithWhereUniqueWithoutDosenWaliInput = {
    where: MahasiswaWhereUniqueInput
    data: XOR<MahasiswaUpdateWithoutDosenWaliInput, MahasiswaUncheckedUpdateWithoutDosenWaliInput>
  }

  export type MahasiswaUpdateManyWithWhereWithoutDosenWaliInput = {
    where: MahasiswaScalarWhereInput
    data: XOR<MahasiswaUpdateManyMutationInput, MahasiswaUncheckedUpdateManyWithoutDosenWaliInput>
  }

  export type ProgramStudiCreateWithoutMahasiswaInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fakultas: FakultasCreateNestedOneWithoutProgramStudiInput
    mataKuliah?: MataKuliahCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUncheckedCreateWithoutMahasiswaInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mataKuliah?: MataKuliahUncheckedCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenUncheckedCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiCreateOrConnectWithoutMahasiswaInput = {
    where: ProgramStudiWhereUniqueInput
    create: XOR<ProgramStudiCreateWithoutMahasiswaInput, ProgramStudiUncheckedCreateWithoutMahasiswaInput>
  }

  export type DosenCreateWithoutMahasiswaWaliInput = {
    id?: string
    nidn: string
    namaLengkap: string
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutDosenInput
  }

  export type DosenUncheckedCreateWithoutMahasiswaWaliInput = {
    id?: string
    nidn: string
    namaLengkap: string
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DosenCreateOrConnectWithoutMahasiswaWaliInput = {
    where: DosenWhereUniqueInput
    create: XOR<DosenCreateWithoutMahasiswaWaliInput, DosenUncheckedCreateWithoutMahasiswaWaliInput>
  }

  export type ProgramStudiUpsertWithoutMahasiswaInput = {
    update: XOR<ProgramStudiUpdateWithoutMahasiswaInput, ProgramStudiUncheckedUpdateWithoutMahasiswaInput>
    create: XOR<ProgramStudiCreateWithoutMahasiswaInput, ProgramStudiUncheckedCreateWithoutMahasiswaInput>
    where?: ProgramStudiWhereInput
  }

  export type ProgramStudiUpdateToOneWithWhereWithoutMahasiswaInput = {
    where?: ProgramStudiWhereInput
    data: XOR<ProgramStudiUpdateWithoutMahasiswaInput, ProgramStudiUncheckedUpdateWithoutMahasiswaInput>
  }

  export type ProgramStudiUpdateWithoutMahasiswaInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fakultas?: FakultasUpdateOneRequiredWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateWithoutMahasiswaInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    fakultasId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mataKuliah?: MataKuliahUncheckedUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUncheckedUpdateManyWithoutProgramStudiNestedInput
  }

  export type DosenUpsertWithoutMahasiswaWaliInput = {
    update: XOR<DosenUpdateWithoutMahasiswaWaliInput, DosenUncheckedUpdateWithoutMahasiswaWaliInput>
    create: XOR<DosenCreateWithoutMahasiswaWaliInput, DosenUncheckedCreateWithoutMahasiswaWaliInput>
    where?: DosenWhereInput
  }

  export type DosenUpdateToOneWithWhereWithoutMahasiswaWaliInput = {
    where?: DosenWhereInput
    data: XOR<DosenUpdateWithoutMahasiswaWaliInput, DosenUncheckedUpdateWithoutMahasiswaWaliInput>
  }

  export type DosenUpdateWithoutMahasiswaWaliInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutDosenNestedInput
  }

  export type DosenUncheckedUpdateWithoutMahasiswaWaliInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramStudiCreateWithoutMataKuliahInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fakultas: FakultasCreateNestedOneWithoutProgramStudiInput
    mahasiswa?: MahasiswaCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiUncheckedCreateWithoutMataKuliahInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    fakultasId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mahasiswa?: MahasiswaUncheckedCreateNestedManyWithoutProgramStudiInput
    dosen?: DosenUncheckedCreateNestedManyWithoutProgramStudiInput
  }

  export type ProgramStudiCreateOrConnectWithoutMataKuliahInput = {
    where: ProgramStudiWhereUniqueInput
    create: XOR<ProgramStudiCreateWithoutMataKuliahInput, ProgramStudiUncheckedCreateWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahCreateWithoutMataKuliahInput = {
    syaratMataKuliah: MataKuliahCreateNestedOneWithoutPrasyaratDariInput
  }

  export type PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput = {
    syaratMataKuliahId: string
  }

  export type PrasyaratMataKuliahCreateOrConnectWithoutMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    create: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahCreateManyMataKuliahInputEnvelope = {
    data: PrasyaratMataKuliahCreateManyMataKuliahInput | PrasyaratMataKuliahCreateManyMataKuliahInput[]
    skipDuplicates?: boolean
  }

  export type PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput = {
    mataKuliah: MataKuliahCreateNestedOneWithoutPrasyaratUntukInput
  }

  export type PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput = {
    mataKuliahId: string
  }

  export type PrasyaratMataKuliahCreateOrConnectWithoutSyaratMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    create: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput>
  }

  export type PrasyaratMataKuliahCreateManySyaratMataKuliahInputEnvelope = {
    data: PrasyaratMataKuliahCreateManySyaratMataKuliahInput | PrasyaratMataKuliahCreateManySyaratMataKuliahInput[]
    skipDuplicates?: boolean
  }

  export type ProgramStudiUpsertWithoutMataKuliahInput = {
    update: XOR<ProgramStudiUpdateWithoutMataKuliahInput, ProgramStudiUncheckedUpdateWithoutMataKuliahInput>
    create: XOR<ProgramStudiCreateWithoutMataKuliahInput, ProgramStudiUncheckedCreateWithoutMataKuliahInput>
    where?: ProgramStudiWhereInput
  }

  export type ProgramStudiUpdateToOneWithWhereWithoutMataKuliahInput = {
    where?: ProgramStudiWhereInput
    data: XOR<ProgramStudiUpdateWithoutMataKuliahInput, ProgramStudiUncheckedUpdateWithoutMataKuliahInput>
  }

  export type ProgramStudiUpdateWithoutMataKuliahInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fakultas?: FakultasUpdateOneRequiredWithoutProgramStudiNestedInput
    mahasiswa?: MahasiswaUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateWithoutMataKuliahInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    fakultasId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswa?: MahasiswaUncheckedUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUncheckedUpdateManyWithoutProgramStudiNestedInput
  }

  export type PrasyaratMataKuliahUpsertWithWhereUniqueWithoutMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    update: XOR<PrasyaratMataKuliahUpdateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedUpdateWithoutMataKuliahInput>
    create: XOR<PrasyaratMataKuliahCreateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahUpdateWithWhereUniqueWithoutMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    data: XOR<PrasyaratMataKuliahUpdateWithoutMataKuliahInput, PrasyaratMataKuliahUncheckedUpdateWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahUpdateManyWithWhereWithoutMataKuliahInput = {
    where: PrasyaratMataKuliahScalarWhereInput
    data: XOR<PrasyaratMataKuliahUpdateManyMutationInput, PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahInput>
  }

  export type PrasyaratMataKuliahScalarWhereInput = {
    AND?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
    OR?: PrasyaratMataKuliahScalarWhereInput[]
    NOT?: PrasyaratMataKuliahScalarWhereInput | PrasyaratMataKuliahScalarWhereInput[]
    mataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
    syaratMataKuliahId?: StringFilter<"PrasyaratMataKuliah"> | string
  }

  export type PrasyaratMataKuliahUpsertWithWhereUniqueWithoutSyaratMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    update: XOR<PrasyaratMataKuliahUpdateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedUpdateWithoutSyaratMataKuliahInput>
    create: XOR<PrasyaratMataKuliahCreateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedCreateWithoutSyaratMataKuliahInput>
  }

  export type PrasyaratMataKuliahUpdateWithWhereUniqueWithoutSyaratMataKuliahInput = {
    where: PrasyaratMataKuliahWhereUniqueInput
    data: XOR<PrasyaratMataKuliahUpdateWithoutSyaratMataKuliahInput, PrasyaratMataKuliahUncheckedUpdateWithoutSyaratMataKuliahInput>
  }

  export type PrasyaratMataKuliahUpdateManyWithWhereWithoutSyaratMataKuliahInput = {
    where: PrasyaratMataKuliahScalarWhereInput
    data: XOR<PrasyaratMataKuliahUpdateManyMutationInput, PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahInput>
  }

  export type MataKuliahCreateWithoutPrasyaratUntukInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutMataKuliahInput
    prasyaratDari?: PrasyaratMataKuliahCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahUncheckedCreateWithoutPrasyaratUntukInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    prasyaratDari?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutSyaratMataKuliahInput
  }

  export type MataKuliahCreateOrConnectWithoutPrasyaratUntukInput = {
    where: MataKuliahWhereUniqueInput
    create: XOR<MataKuliahCreateWithoutPrasyaratUntukInput, MataKuliahUncheckedCreateWithoutPrasyaratUntukInput>
  }

  export type MataKuliahCreateWithoutPrasyaratDariInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
    programStudi: ProgramStudiCreateNestedOneWithoutMataKuliahInput
    prasyaratUntuk?: PrasyaratMataKuliahCreateNestedManyWithoutMataKuliahInput
  }

  export type MataKuliahUncheckedCreateWithoutPrasyaratDariInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedCreateNestedManyWithoutMataKuliahInput
  }

  export type MataKuliahCreateOrConnectWithoutPrasyaratDariInput = {
    where: MataKuliahWhereUniqueInput
    create: XOR<MataKuliahCreateWithoutPrasyaratDariInput, MataKuliahUncheckedCreateWithoutPrasyaratDariInput>
  }

  export type MataKuliahUpsertWithoutPrasyaratUntukInput = {
    update: XOR<MataKuliahUpdateWithoutPrasyaratUntukInput, MataKuliahUncheckedUpdateWithoutPrasyaratUntukInput>
    create: XOR<MataKuliahCreateWithoutPrasyaratUntukInput, MataKuliahUncheckedCreateWithoutPrasyaratUntukInput>
    where?: MataKuliahWhereInput
  }

  export type MataKuliahUpdateToOneWithWhereWithoutPrasyaratUntukInput = {
    where?: MataKuliahWhereInput
    data: XOR<MataKuliahUpdateWithoutPrasyaratUntukInput, MataKuliahUncheckedUpdateWithoutPrasyaratUntukInput>
  }

  export type MataKuliahUpdateWithoutPrasyaratUntukInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutMataKuliahNestedInput
    prasyaratDari?: PrasyaratMataKuliahUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahUncheckedUpdateWithoutPrasyaratUntukInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prasyaratDari?: PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahUpsertWithoutPrasyaratDariInput = {
    update: XOR<MataKuliahUpdateWithoutPrasyaratDariInput, MataKuliahUncheckedUpdateWithoutPrasyaratDariInput>
    create: XOR<MataKuliahCreateWithoutPrasyaratDariInput, MataKuliahUncheckedCreateWithoutPrasyaratDariInput>
    where?: MataKuliahWhereInput
  }

  export type MataKuliahUpdateToOneWithWhereWithoutPrasyaratDariInput = {
    where?: MataKuliahWhereInput
    data: XOR<MataKuliahUpdateWithoutPrasyaratDariInput, MataKuliahUncheckedUpdateWithoutPrasyaratDariInput>
  }

  export type MataKuliahUpdateWithoutPrasyaratDariInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutMataKuliahNestedInput
    prasyaratUntuk?: PrasyaratMataKuliahUpdateManyWithoutMataKuliahNestedInput
  }

  export type MataKuliahUncheckedUpdateWithoutPrasyaratDariInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahNestedInput
  }

  export type ProgramStudiCreateManyFakultasInput = {
    id?: string
    kode: string
    nama: string
    jenjang: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramStudiUpdateWithoutFakultasInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswa?: MahasiswaUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateWithoutFakultasInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswa?: MahasiswaUncheckedUpdateManyWithoutProgramStudiNestedInput
    mataKuliah?: MataKuliahUncheckedUpdateManyWithoutProgramStudiNestedInput
    dosen?: DosenUncheckedUpdateManyWithoutProgramStudiNestedInput
  }

  export type ProgramStudiUncheckedUpdateManyWithoutFakultasInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    jenjang?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaCreateManyProgramStudiInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    dosenWaliId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MataKuliahCreateManyProgramStudiInput = {
    id?: string
    kode: string
    nama: string
    sks: number
    semester: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DosenCreateManyProgramStudiInput = {
    id?: string
    nidn: string
    namaLengkap: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dosenWali?: DosenUpdateOneWithoutMahasiswaWaliNestedInput
  }

  export type MahasiswaUncheckedUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    dosenWaliId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaUncheckedUpdateManyWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    dosenWaliId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MataKuliahUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUpdateManyWithoutMataKuliahNestedInput
    prasyaratDari?: PrasyaratMataKuliahUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahUncheckedUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    prasyaratUntuk?: PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahNestedInput
    prasyaratDari?: PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahNestedInput
  }

  export type MataKuliahUncheckedUpdateManyWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    sks?: IntFieldUpdateOperationsInput | number
    semester?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DosenUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswaWali?: MahasiswaUpdateManyWithoutDosenWaliNestedInput
  }

  export type DosenUncheckedUpdateWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mahasiswaWali?: MahasiswaUncheckedUpdateManyWithoutDosenWaliNestedInput
  }

  export type DosenUncheckedUpdateManyWithoutProgramStudiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nidn?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaCreateManyDosenWaliInput = {
    id?: string
    nim: string
    namaLengkap: string
    angkatan: number
    status?: $Enums.StatusMhs
    prodiId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MahasiswaUpdateWithoutDosenWaliInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    programStudi?: ProgramStudiUpdateOneRequiredWithoutMahasiswaNestedInput
  }

  export type MahasiswaUncheckedUpdateWithoutDosenWaliInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MahasiswaUncheckedUpdateManyWithoutDosenWaliInput = {
    id?: StringFieldUpdateOperationsInput | string
    nim?: StringFieldUpdateOperationsInput | string
    namaLengkap?: StringFieldUpdateOperationsInput | string
    angkatan?: IntFieldUpdateOperationsInput | number
    status?: EnumStatusMhsFieldUpdateOperationsInput | $Enums.StatusMhs
    prodiId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrasyaratMataKuliahCreateManyMataKuliahInput = {
    syaratMataKuliahId: string
  }

  export type PrasyaratMataKuliahCreateManySyaratMataKuliahInput = {
    mataKuliahId: string
  }

  export type PrasyaratMataKuliahUpdateWithoutMataKuliahInput = {
    syaratMataKuliah?: MataKuliahUpdateOneRequiredWithoutPrasyaratDariNestedInput
  }

  export type PrasyaratMataKuliahUncheckedUpdateWithoutMataKuliahInput = {
    syaratMataKuliahId?: StringFieldUpdateOperationsInput | string
  }

  export type PrasyaratMataKuliahUncheckedUpdateManyWithoutMataKuliahInput = {
    syaratMataKuliahId?: StringFieldUpdateOperationsInput | string
  }

  export type PrasyaratMataKuliahUpdateWithoutSyaratMataKuliahInput = {
    mataKuliah?: MataKuliahUpdateOneRequiredWithoutPrasyaratUntukNestedInput
  }

  export type PrasyaratMataKuliahUncheckedUpdateWithoutSyaratMataKuliahInput = {
    mataKuliahId?: StringFieldUpdateOperationsInput | string
  }

  export type PrasyaratMataKuliahUncheckedUpdateManyWithoutSyaratMataKuliahInput = {
    mataKuliahId?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
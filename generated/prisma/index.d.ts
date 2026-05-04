
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model clase_programada
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type clase_programada = $Result.DefaultSelection<Prisma.$clase_programadaPayload>
/**
 * Model clase_registro
 * 
 */
export type clase_registro = $Result.DefaultSelection<Prisma.$clase_registroPayload>
/**
 * Model horario
 * 
 */
export type horario = $Result.DefaultSelection<Prisma.$horarioPayload>
/**
 * Model materia
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type materia = $Result.DefaultSelection<Prisma.$materiaPayload>
/**
 * Model profesor
 * 
 */
export type profesor = $Result.DefaultSelection<Prisma.$profesorPayload>
/**
 * Model salon
 * 
 */
export type salon = $Result.DefaultSelection<Prisma.$salonPayload>
/**
 * Model salon_apartado
 * 
 */
export type salon_apartado = $Result.DefaultSelection<Prisma.$salon_apartadoPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Clase_programadas
 * const clase_programadas = await prisma.clase_programada.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Clase_programadas
   * const clase_programadas = await prisma.clase_programada.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.clase_programada`: Exposes CRUD operations for the **clase_programada** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Clase_programadas
    * const clase_programadas = await prisma.clase_programada.findMany()
    * ```
    */
  get clase_programada(): Prisma.clase_programadaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.clase_registro`: Exposes CRUD operations for the **clase_registro** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Clase_registros
    * const clase_registros = await prisma.clase_registro.findMany()
    * ```
    */
  get clase_registro(): Prisma.clase_registroDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.horario`: Exposes CRUD operations for the **horario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Horarios
    * const horarios = await prisma.horario.findMany()
    * ```
    */
  get horario(): Prisma.horarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.materia`: Exposes CRUD operations for the **materia** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Materias
    * const materias = await prisma.materia.findMany()
    * ```
    */
  get materia(): Prisma.materiaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.profesor`: Exposes CRUD operations for the **profesor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Profesors
    * const profesors = await prisma.profesor.findMany()
    * ```
    */
  get profesor(): Prisma.profesorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.salon`: Exposes CRUD operations for the **salon** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Salons
    * const salons = await prisma.salon.findMany()
    * ```
    */
  get salon(): Prisma.salonDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.salon_apartado`: Exposes CRUD operations for the **salon_apartado** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Salon_apartados
    * const salon_apartados = await prisma.salon_apartado.findMany()
    * ```
    */
  get salon_apartado(): Prisma.salon_apartadoDelegate<ExtArgs, ClientOptions>;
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
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 6.6.0
   * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    clase_programada: 'clase_programada',
    clase_registro: 'clase_registro',
    horario: 'horario',
    materia: 'materia',
    profesor: 'profesor',
    salon: 'salon',
    salon_apartado: 'salon_apartado'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "clase_programada" | "clase_registro" | "horario" | "materia" | "profesor" | "salon" | "salon_apartado"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      clase_programada: {
        payload: Prisma.$clase_programadaPayload<ExtArgs>
        fields: Prisma.clase_programadaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.clase_programadaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.clase_programadaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          findFirst: {
            args: Prisma.clase_programadaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.clase_programadaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          findMany: {
            args: Prisma.clase_programadaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>[]
          }
          create: {
            args: Prisma.clase_programadaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          createMany: {
            args: Prisma.clase_programadaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.clase_programadaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>[]
          }
          delete: {
            args: Prisma.clase_programadaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          update: {
            args: Prisma.clase_programadaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          deleteMany: {
            args: Prisma.clase_programadaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.clase_programadaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.clase_programadaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>[]
          }
          upsert: {
            args: Prisma.clase_programadaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_programadaPayload>
          }
          aggregate: {
            args: Prisma.Clase_programadaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateClase_programada>
          }
          groupBy: {
            args: Prisma.clase_programadaGroupByArgs<ExtArgs>
            result: $Utils.Optional<Clase_programadaGroupByOutputType>[]
          }
          count: {
            args: Prisma.clase_programadaCountArgs<ExtArgs>
            result: $Utils.Optional<Clase_programadaCountAggregateOutputType> | number
          }
        }
      }
      clase_registro: {
        payload: Prisma.$clase_registroPayload<ExtArgs>
        fields: Prisma.clase_registroFieldRefs
        operations: {
          findUnique: {
            args: Prisma.clase_registroFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.clase_registroFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          findFirst: {
            args: Prisma.clase_registroFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.clase_registroFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          findMany: {
            args: Prisma.clase_registroFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>[]
          }
          create: {
            args: Prisma.clase_registroCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          createMany: {
            args: Prisma.clase_registroCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.clase_registroCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>[]
          }
          delete: {
            args: Prisma.clase_registroDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          update: {
            args: Prisma.clase_registroUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          deleteMany: {
            args: Prisma.clase_registroDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.clase_registroUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.clase_registroUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>[]
          }
          upsert: {
            args: Prisma.clase_registroUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$clase_registroPayload>
          }
          aggregate: {
            args: Prisma.Clase_registroAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateClase_registro>
          }
          groupBy: {
            args: Prisma.clase_registroGroupByArgs<ExtArgs>
            result: $Utils.Optional<Clase_registroGroupByOutputType>[]
          }
          count: {
            args: Prisma.clase_registroCountArgs<ExtArgs>
            result: $Utils.Optional<Clase_registroCountAggregateOutputType> | number
          }
        }
      }
      horario: {
        payload: Prisma.$horarioPayload<ExtArgs>
        fields: Prisma.horarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.horarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.horarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          findFirst: {
            args: Prisma.horarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.horarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          findMany: {
            args: Prisma.horarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>[]
          }
          create: {
            args: Prisma.horarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          createMany: {
            args: Prisma.horarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.horarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>[]
          }
          delete: {
            args: Prisma.horarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          update: {
            args: Prisma.horarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          deleteMany: {
            args: Prisma.horarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.horarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.horarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>[]
          }
          upsert: {
            args: Prisma.horarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$horarioPayload>
          }
          aggregate: {
            args: Prisma.HorarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHorario>
          }
          groupBy: {
            args: Prisma.horarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<HorarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.horarioCountArgs<ExtArgs>
            result: $Utils.Optional<HorarioCountAggregateOutputType> | number
          }
        }
      }
      materia: {
        payload: Prisma.$materiaPayload<ExtArgs>
        fields: Prisma.materiaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.materiaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.materiaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          findFirst: {
            args: Prisma.materiaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.materiaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          findMany: {
            args: Prisma.materiaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>[]
          }
          create: {
            args: Prisma.materiaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          createMany: {
            args: Prisma.materiaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.materiaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>[]
          }
          delete: {
            args: Prisma.materiaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          update: {
            args: Prisma.materiaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          deleteMany: {
            args: Prisma.materiaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.materiaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.materiaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>[]
          }
          upsert: {
            args: Prisma.materiaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$materiaPayload>
          }
          aggregate: {
            args: Prisma.MateriaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMateria>
          }
          groupBy: {
            args: Prisma.materiaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MateriaGroupByOutputType>[]
          }
          count: {
            args: Prisma.materiaCountArgs<ExtArgs>
            result: $Utils.Optional<MateriaCountAggregateOutputType> | number
          }
        }
      }
      profesor: {
        payload: Prisma.$profesorPayload<ExtArgs>
        fields: Prisma.profesorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.profesorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.profesorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          findFirst: {
            args: Prisma.profesorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.profesorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          findMany: {
            args: Prisma.profesorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>[]
          }
          create: {
            args: Prisma.profesorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          createMany: {
            args: Prisma.profesorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.profesorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>[]
          }
          delete: {
            args: Prisma.profesorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          update: {
            args: Prisma.profesorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          deleteMany: {
            args: Prisma.profesorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.profesorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.profesorUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>[]
          }
          upsert: {
            args: Prisma.profesorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$profesorPayload>
          }
          aggregate: {
            args: Prisma.ProfesorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProfesor>
          }
          groupBy: {
            args: Prisma.profesorGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProfesorGroupByOutputType>[]
          }
          count: {
            args: Prisma.profesorCountArgs<ExtArgs>
            result: $Utils.Optional<ProfesorCountAggregateOutputType> | number
          }
        }
      }
      salon: {
        payload: Prisma.$salonPayload<ExtArgs>
        fields: Prisma.salonFieldRefs
        operations: {
          findUnique: {
            args: Prisma.salonFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.salonFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          findFirst: {
            args: Prisma.salonFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.salonFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          findMany: {
            args: Prisma.salonFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>[]
          }
          create: {
            args: Prisma.salonCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          createMany: {
            args: Prisma.salonCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.salonCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>[]
          }
          delete: {
            args: Prisma.salonDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          update: {
            args: Prisma.salonUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          deleteMany: {
            args: Prisma.salonDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.salonUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.salonUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>[]
          }
          upsert: {
            args: Prisma.salonUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salonPayload>
          }
          aggregate: {
            args: Prisma.SalonAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSalon>
          }
          groupBy: {
            args: Prisma.salonGroupByArgs<ExtArgs>
            result: $Utils.Optional<SalonGroupByOutputType>[]
          }
          count: {
            args: Prisma.salonCountArgs<ExtArgs>
            result: $Utils.Optional<SalonCountAggregateOutputType> | number
          }
        }
      }
      salon_apartado: {
        payload: Prisma.$salon_apartadoPayload<ExtArgs>
        fields: Prisma.salon_apartadoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.salon_apartadoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.salon_apartadoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          findFirst: {
            args: Prisma.salon_apartadoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.salon_apartadoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          findMany: {
            args: Prisma.salon_apartadoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>[]
          }
          create: {
            args: Prisma.salon_apartadoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          createMany: {
            args: Prisma.salon_apartadoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.salon_apartadoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>[]
          }
          delete: {
            args: Prisma.salon_apartadoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          update: {
            args: Prisma.salon_apartadoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          deleteMany: {
            args: Prisma.salon_apartadoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.salon_apartadoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.salon_apartadoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>[]
          }
          upsert: {
            args: Prisma.salon_apartadoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salon_apartadoPayload>
          }
          aggregate: {
            args: Prisma.Salon_apartadoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSalon_apartado>
          }
          groupBy: {
            args: Prisma.salon_apartadoGroupByArgs<ExtArgs>
            result: $Utils.Optional<Salon_apartadoGroupByOutputType>[]
          }
          count: {
            args: Prisma.salon_apartadoCountArgs<ExtArgs>
            result: $Utils.Optional<Salon_apartadoCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
  }
  export type GlobalOmitConfig = {
    clase_programada?: clase_programadaOmit
    clase_registro?: clase_registroOmit
    horario?: horarioOmit
    materia?: materiaOmit
    profesor?: profesorOmit
    salon?: salonOmit
    salon_apartado?: salon_apartadoOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type Clase_programadaCountOutputType
   */

  export type Clase_programadaCountOutputType = {
    clase_registro: number
  }

  export type Clase_programadaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_registro?: boolean | Clase_programadaCountOutputTypeCountClase_registroArgs
  }

  // Custom InputTypes
  /**
   * Clase_programadaCountOutputType without action
   */
  export type Clase_programadaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Clase_programadaCountOutputType
     */
    select?: Clase_programadaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Clase_programadaCountOutputType without action
   */
  export type Clase_programadaCountOutputTypeCountClase_registroArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_registroWhereInput
  }


  /**
   * Count Type HorarioCountOutputType
   */

  export type HorarioCountOutputType = {
    clase_programada: number
    salon_apartado: number
  }

  export type HorarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | HorarioCountOutputTypeCountClase_programadaArgs
    salon_apartado?: boolean | HorarioCountOutputTypeCountSalon_apartadoArgs
  }

  // Custom InputTypes
  /**
   * HorarioCountOutputType without action
   */
  export type HorarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HorarioCountOutputType
     */
    select?: HorarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HorarioCountOutputType without action
   */
  export type HorarioCountOutputTypeCountClase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_programadaWhereInput
  }

  /**
   * HorarioCountOutputType without action
   */
  export type HorarioCountOutputTypeCountSalon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salon_apartadoWhereInput
  }


  /**
   * Count Type MateriaCountOutputType
   */

  export type MateriaCountOutputType = {
    clase_programada: number
    salon_apartado: number
  }

  export type MateriaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | MateriaCountOutputTypeCountClase_programadaArgs
    salon_apartado?: boolean | MateriaCountOutputTypeCountSalon_apartadoArgs
  }

  // Custom InputTypes
  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MateriaCountOutputType
     */
    select?: MateriaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeCountClase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_programadaWhereInput
  }

  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeCountSalon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salon_apartadoWhereInput
  }


  /**
   * Count Type ProfesorCountOutputType
   */

  export type ProfesorCountOutputType = {
    clase_programada: number
    salon_apartado: number
  }

  export type ProfesorCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | ProfesorCountOutputTypeCountClase_programadaArgs
    salon_apartado?: boolean | ProfesorCountOutputTypeCountSalon_apartadoArgs
  }

  // Custom InputTypes
  /**
   * ProfesorCountOutputType without action
   */
  export type ProfesorCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfesorCountOutputType
     */
    select?: ProfesorCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProfesorCountOutputType without action
   */
  export type ProfesorCountOutputTypeCountClase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_programadaWhereInput
  }

  /**
   * ProfesorCountOutputType without action
   */
  export type ProfesorCountOutputTypeCountSalon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salon_apartadoWhereInput
  }


  /**
   * Count Type SalonCountOutputType
   */

  export type SalonCountOutputType = {
    clase_programada: number
    salon_apartado: number
  }

  export type SalonCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | SalonCountOutputTypeCountClase_programadaArgs
    salon_apartado?: boolean | SalonCountOutputTypeCountSalon_apartadoArgs
  }

  // Custom InputTypes
  /**
   * SalonCountOutputType without action
   */
  export type SalonCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SalonCountOutputType
     */
    select?: SalonCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SalonCountOutputType without action
   */
  export type SalonCountOutputTypeCountClase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_programadaWhereInput
  }

  /**
   * SalonCountOutputType without action
   */
  export type SalonCountOutputTypeCountSalon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salon_apartadoWhereInput
  }


  /**
   * Count Type Salon_apartadoCountOutputType
   */

  export type Salon_apartadoCountOutputType = {
    clase_registro: number
  }

  export type Salon_apartadoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_registro?: boolean | Salon_apartadoCountOutputTypeCountClase_registroArgs
  }

  // Custom InputTypes
  /**
   * Salon_apartadoCountOutputType without action
   */
  export type Salon_apartadoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Salon_apartadoCountOutputType
     */
    select?: Salon_apartadoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Salon_apartadoCountOutputType without action
   */
  export type Salon_apartadoCountOutputTypeCountClase_registroArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_registroWhereInput
  }


  /**
   * Models
   */

  /**
   * Model clase_programada
   */

  export type AggregateClase_programada = {
    _count: Clase_programadaCountAggregateOutputType | null
    _avg: Clase_programadaAvgAggregateOutputType | null
    _sum: Clase_programadaSumAggregateOutputType | null
    _min: Clase_programadaMinAggregateOutputType | null
    _max: Clase_programadaMaxAggregateOutputType | null
  }

  export type Clase_programadaAvgAggregateOutputType = {
    id: number | null
    dia_semana: number | null
    horario_id: number | null
    salon_id: number | null
    materia_id: number | null
    profesor_id: number | null
  }

  export type Clase_programadaSumAggregateOutputType = {
    id: number | null
    dia_semana: number | null
    horario_id: number | null
    salon_id: number | null
    materia_id: number | null
    profesor_id: number | null
  }

  export type Clase_programadaMinAggregateOutputType = {
    id: number | null
    dia_semana: number | null
    horario_id: number | null
    salon_id: number | null
    materia_id: number | null
    profesor_id: number | null
  }

  export type Clase_programadaMaxAggregateOutputType = {
    id: number | null
    dia_semana: number | null
    horario_id: number | null
    salon_id: number | null
    materia_id: number | null
    profesor_id: number | null
  }

  export type Clase_programadaCountAggregateOutputType = {
    id: number
    dia_semana: number
    horario_id: number
    salon_id: number
    materia_id: number
    profesor_id: number
    _all: number
  }


  export type Clase_programadaAvgAggregateInputType = {
    id?: true
    dia_semana?: true
    horario_id?: true
    salon_id?: true
    materia_id?: true
    profesor_id?: true
  }

  export type Clase_programadaSumAggregateInputType = {
    id?: true
    dia_semana?: true
    horario_id?: true
    salon_id?: true
    materia_id?: true
    profesor_id?: true
  }

  export type Clase_programadaMinAggregateInputType = {
    id?: true
    dia_semana?: true
    horario_id?: true
    salon_id?: true
    materia_id?: true
    profesor_id?: true
  }

  export type Clase_programadaMaxAggregateInputType = {
    id?: true
    dia_semana?: true
    horario_id?: true
    salon_id?: true
    materia_id?: true
    profesor_id?: true
  }

  export type Clase_programadaCountAggregateInputType = {
    id?: true
    dia_semana?: true
    horario_id?: true
    salon_id?: true
    materia_id?: true
    profesor_id?: true
    _all?: true
  }

  export type Clase_programadaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which clase_programada to aggregate.
     */
    where?: clase_programadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_programadas to fetch.
     */
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: clase_programadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_programadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_programadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned clase_programadas
    **/
    _count?: true | Clase_programadaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Clase_programadaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Clase_programadaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Clase_programadaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Clase_programadaMaxAggregateInputType
  }

  export type GetClase_programadaAggregateType<T extends Clase_programadaAggregateArgs> = {
        [P in keyof T & keyof AggregateClase_programada]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateClase_programada[P]>
      : GetScalarType<T[P], AggregateClase_programada[P]>
  }




  export type clase_programadaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_programadaWhereInput
    orderBy?: clase_programadaOrderByWithAggregationInput | clase_programadaOrderByWithAggregationInput[]
    by: Clase_programadaScalarFieldEnum[] | Clase_programadaScalarFieldEnum
    having?: clase_programadaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Clase_programadaCountAggregateInputType | true
    _avg?: Clase_programadaAvgAggregateInputType
    _sum?: Clase_programadaSumAggregateInputType
    _min?: Clase_programadaMinAggregateInputType
    _max?: Clase_programadaMaxAggregateInputType
  }

  export type Clase_programadaGroupByOutputType = {
    id: number
    dia_semana: number
    horario_id: number | null
    salon_id: number | null
    materia_id: number | null
    profesor_id: number | null
    _count: Clase_programadaCountAggregateOutputType | null
    _avg: Clase_programadaAvgAggregateOutputType | null
    _sum: Clase_programadaSumAggregateOutputType | null
    _min: Clase_programadaMinAggregateOutputType | null
    _max: Clase_programadaMaxAggregateOutputType | null
  }

  type GetClase_programadaGroupByPayload<T extends clase_programadaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Clase_programadaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Clase_programadaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Clase_programadaGroupByOutputType[P]>
            : GetScalarType<T[P], Clase_programadaGroupByOutputType[P]>
        }
      >
    >


  export type clase_programadaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dia_semana?: boolean
    horario_id?: boolean
    salon_id?: boolean
    materia_id?: boolean
    profesor_id?: boolean
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
    clase_registro?: boolean | clase_programada$clase_registroArgs<ExtArgs>
    _count?: boolean | Clase_programadaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["clase_programada"]>

  export type clase_programadaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dia_semana?: boolean
    horario_id?: boolean
    salon_id?: boolean
    materia_id?: boolean
    profesor_id?: boolean
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
  }, ExtArgs["result"]["clase_programada"]>

  export type clase_programadaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dia_semana?: boolean
    horario_id?: boolean
    salon_id?: boolean
    materia_id?: boolean
    profesor_id?: boolean
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
  }, ExtArgs["result"]["clase_programada"]>

  export type clase_programadaSelectScalar = {
    id?: boolean
    dia_semana?: boolean
    horario_id?: boolean
    salon_id?: boolean
    materia_id?: boolean
    profesor_id?: boolean
  }

  export type clase_programadaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "dia_semana" | "horario_id" | "salon_id" | "materia_id" | "profesor_id", ExtArgs["result"]["clase_programada"]>
  export type clase_programadaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
    clase_registro?: boolean | clase_programada$clase_registroArgs<ExtArgs>
    _count?: boolean | Clase_programadaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type clase_programadaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
  }
  export type clase_programadaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horario?: boolean | clase_programada$horarioArgs<ExtArgs>
    materia?: boolean | clase_programada$materiaArgs<ExtArgs>
    profesor?: boolean | clase_programada$profesorArgs<ExtArgs>
    salon?: boolean | clase_programada$salonArgs<ExtArgs>
  }

  export type $clase_programadaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "clase_programada"
    objects: {
      horario: Prisma.$horarioPayload<ExtArgs> | null
      materia: Prisma.$materiaPayload<ExtArgs> | null
      profesor: Prisma.$profesorPayload<ExtArgs> | null
      salon: Prisma.$salonPayload<ExtArgs> | null
      clase_registro: Prisma.$clase_registroPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      dia_semana: number
      horario_id: number | null
      salon_id: number | null
      materia_id: number | null
      profesor_id: number | null
    }, ExtArgs["result"]["clase_programada"]>
    composites: {}
  }

  type clase_programadaGetPayload<S extends boolean | null | undefined | clase_programadaDefaultArgs> = $Result.GetResult<Prisma.$clase_programadaPayload, S>

  type clase_programadaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<clase_programadaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Clase_programadaCountAggregateInputType | true
    }

  export interface clase_programadaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['clase_programada'], meta: { name: 'clase_programada' } }
    /**
     * Find zero or one Clase_programada that matches the filter.
     * @param {clase_programadaFindUniqueArgs} args - Arguments to find a Clase_programada
     * @example
     * // Get one Clase_programada
     * const clase_programada = await prisma.clase_programada.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends clase_programadaFindUniqueArgs>(args: SelectSubset<T, clase_programadaFindUniqueArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Clase_programada that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {clase_programadaFindUniqueOrThrowArgs} args - Arguments to find a Clase_programada
     * @example
     * // Get one Clase_programada
     * const clase_programada = await prisma.clase_programada.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends clase_programadaFindUniqueOrThrowArgs>(args: SelectSubset<T, clase_programadaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Clase_programada that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaFindFirstArgs} args - Arguments to find a Clase_programada
     * @example
     * // Get one Clase_programada
     * const clase_programada = await prisma.clase_programada.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends clase_programadaFindFirstArgs>(args?: SelectSubset<T, clase_programadaFindFirstArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Clase_programada that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaFindFirstOrThrowArgs} args - Arguments to find a Clase_programada
     * @example
     * // Get one Clase_programada
     * const clase_programada = await prisma.clase_programada.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends clase_programadaFindFirstOrThrowArgs>(args?: SelectSubset<T, clase_programadaFindFirstOrThrowArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Clase_programadas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Clase_programadas
     * const clase_programadas = await prisma.clase_programada.findMany()
     * 
     * // Get first 10 Clase_programadas
     * const clase_programadas = await prisma.clase_programada.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const clase_programadaWithIdOnly = await prisma.clase_programada.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends clase_programadaFindManyArgs>(args?: SelectSubset<T, clase_programadaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Clase_programada.
     * @param {clase_programadaCreateArgs} args - Arguments to create a Clase_programada.
     * @example
     * // Create one Clase_programada
     * const Clase_programada = await prisma.clase_programada.create({
     *   data: {
     *     // ... data to create a Clase_programada
     *   }
     * })
     * 
     */
    create<T extends clase_programadaCreateArgs>(args: SelectSubset<T, clase_programadaCreateArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Clase_programadas.
     * @param {clase_programadaCreateManyArgs} args - Arguments to create many Clase_programadas.
     * @example
     * // Create many Clase_programadas
     * const clase_programada = await prisma.clase_programada.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends clase_programadaCreateManyArgs>(args?: SelectSubset<T, clase_programadaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Clase_programadas and returns the data saved in the database.
     * @param {clase_programadaCreateManyAndReturnArgs} args - Arguments to create many Clase_programadas.
     * @example
     * // Create many Clase_programadas
     * const clase_programada = await prisma.clase_programada.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Clase_programadas and only return the `id`
     * const clase_programadaWithIdOnly = await prisma.clase_programada.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends clase_programadaCreateManyAndReturnArgs>(args?: SelectSubset<T, clase_programadaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Clase_programada.
     * @param {clase_programadaDeleteArgs} args - Arguments to delete one Clase_programada.
     * @example
     * // Delete one Clase_programada
     * const Clase_programada = await prisma.clase_programada.delete({
     *   where: {
     *     // ... filter to delete one Clase_programada
     *   }
     * })
     * 
     */
    delete<T extends clase_programadaDeleteArgs>(args: SelectSubset<T, clase_programadaDeleteArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Clase_programada.
     * @param {clase_programadaUpdateArgs} args - Arguments to update one Clase_programada.
     * @example
     * // Update one Clase_programada
     * const clase_programada = await prisma.clase_programada.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends clase_programadaUpdateArgs>(args: SelectSubset<T, clase_programadaUpdateArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Clase_programadas.
     * @param {clase_programadaDeleteManyArgs} args - Arguments to filter Clase_programadas to delete.
     * @example
     * // Delete a few Clase_programadas
     * const { count } = await prisma.clase_programada.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends clase_programadaDeleteManyArgs>(args?: SelectSubset<T, clase_programadaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clase_programadas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Clase_programadas
     * const clase_programada = await prisma.clase_programada.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends clase_programadaUpdateManyArgs>(args: SelectSubset<T, clase_programadaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clase_programadas and returns the data updated in the database.
     * @param {clase_programadaUpdateManyAndReturnArgs} args - Arguments to update many Clase_programadas.
     * @example
     * // Update many Clase_programadas
     * const clase_programada = await prisma.clase_programada.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Clase_programadas and only return the `id`
     * const clase_programadaWithIdOnly = await prisma.clase_programada.updateManyAndReturn({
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
    updateManyAndReturn<T extends clase_programadaUpdateManyAndReturnArgs>(args: SelectSubset<T, clase_programadaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Clase_programada.
     * @param {clase_programadaUpsertArgs} args - Arguments to update or create a Clase_programada.
     * @example
     * // Update or create a Clase_programada
     * const clase_programada = await prisma.clase_programada.upsert({
     *   create: {
     *     // ... data to create a Clase_programada
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Clase_programada we want to update
     *   }
     * })
     */
    upsert<T extends clase_programadaUpsertArgs>(args: SelectSubset<T, clase_programadaUpsertArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Clase_programadas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaCountArgs} args - Arguments to filter Clase_programadas to count.
     * @example
     * // Count the number of Clase_programadas
     * const count = await prisma.clase_programada.count({
     *   where: {
     *     // ... the filter for the Clase_programadas we want to count
     *   }
     * })
    **/
    count<T extends clase_programadaCountArgs>(
      args?: Subset<T, clase_programadaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Clase_programadaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Clase_programada.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Clase_programadaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Clase_programadaAggregateArgs>(args: Subset<T, Clase_programadaAggregateArgs>): Prisma.PrismaPromise<GetClase_programadaAggregateType<T>>

    /**
     * Group by Clase_programada.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_programadaGroupByArgs} args - Group by arguments.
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
      T extends clase_programadaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: clase_programadaGroupByArgs['orderBy'] }
        : { orderBy?: clase_programadaGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, clase_programadaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClase_programadaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the clase_programada model
   */
  readonly fields: clase_programadaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for clase_programada.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__clase_programadaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    horario<T extends clase_programada$horarioArgs<ExtArgs> = {}>(args?: Subset<T, clase_programada$horarioArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    materia<T extends clase_programada$materiaArgs<ExtArgs> = {}>(args?: Subset<T, clase_programada$materiaArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    profesor<T extends clase_programada$profesorArgs<ExtArgs> = {}>(args?: Subset<T, clase_programada$profesorArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    salon<T extends clase_programada$salonArgs<ExtArgs> = {}>(args?: Subset<T, clase_programada$salonArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    clase_registro<T extends clase_programada$clase_registroArgs<ExtArgs> = {}>(args?: Subset<T, clase_programada$clase_registroArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the clase_programada model
   */
  interface clase_programadaFieldRefs {
    readonly id: FieldRef<"clase_programada", 'Int'>
    readonly dia_semana: FieldRef<"clase_programada", 'Int'>
    readonly horario_id: FieldRef<"clase_programada", 'Int'>
    readonly salon_id: FieldRef<"clase_programada", 'Int'>
    readonly materia_id: FieldRef<"clase_programada", 'Int'>
    readonly profesor_id: FieldRef<"clase_programada", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * clase_programada findUnique
   */
  export type clase_programadaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter, which clase_programada to fetch.
     */
    where: clase_programadaWhereUniqueInput
  }

  /**
   * clase_programada findUniqueOrThrow
   */
  export type clase_programadaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter, which clase_programada to fetch.
     */
    where: clase_programadaWhereUniqueInput
  }

  /**
   * clase_programada findFirst
   */
  export type clase_programadaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter, which clase_programada to fetch.
     */
    where?: clase_programadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_programadas to fetch.
     */
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for clase_programadas.
     */
    cursor?: clase_programadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_programadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_programadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of clase_programadas.
     */
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * clase_programada findFirstOrThrow
   */
  export type clase_programadaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter, which clase_programada to fetch.
     */
    where?: clase_programadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_programadas to fetch.
     */
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for clase_programadas.
     */
    cursor?: clase_programadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_programadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_programadas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of clase_programadas.
     */
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * clase_programada findMany
   */
  export type clase_programadaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter, which clase_programadas to fetch.
     */
    where?: clase_programadaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_programadas to fetch.
     */
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing clase_programadas.
     */
    cursor?: clase_programadaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_programadas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_programadas.
     */
    skip?: number
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * clase_programada create
   */
  export type clase_programadaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * The data needed to create a clase_programada.
     */
    data: XOR<clase_programadaCreateInput, clase_programadaUncheckedCreateInput>
  }

  /**
   * clase_programada createMany
   */
  export type clase_programadaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many clase_programadas.
     */
    data: clase_programadaCreateManyInput | clase_programadaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * clase_programada createManyAndReturn
   */
  export type clase_programadaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * The data used to create many clase_programadas.
     */
    data: clase_programadaCreateManyInput | clase_programadaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * clase_programada update
   */
  export type clase_programadaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * The data needed to update a clase_programada.
     */
    data: XOR<clase_programadaUpdateInput, clase_programadaUncheckedUpdateInput>
    /**
     * Choose, which clase_programada to update.
     */
    where: clase_programadaWhereUniqueInput
  }

  /**
   * clase_programada updateMany
   */
  export type clase_programadaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update clase_programadas.
     */
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyInput>
    /**
     * Filter which clase_programadas to update
     */
    where?: clase_programadaWhereInput
    /**
     * Limit how many clase_programadas to update.
     */
    limit?: number
  }

  /**
   * clase_programada updateManyAndReturn
   */
  export type clase_programadaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * The data used to update clase_programadas.
     */
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyInput>
    /**
     * Filter which clase_programadas to update
     */
    where?: clase_programadaWhereInput
    /**
     * Limit how many clase_programadas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * clase_programada upsert
   */
  export type clase_programadaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * The filter to search for the clase_programada to update in case it exists.
     */
    where: clase_programadaWhereUniqueInput
    /**
     * In case the clase_programada found by the `where` argument doesn't exist, create a new clase_programada with this data.
     */
    create: XOR<clase_programadaCreateInput, clase_programadaUncheckedCreateInput>
    /**
     * In case the clase_programada was found with the provided `where` argument, update it with this data.
     */
    update: XOR<clase_programadaUpdateInput, clase_programadaUncheckedUpdateInput>
  }

  /**
   * clase_programada delete
   */
  export type clase_programadaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    /**
     * Filter which clase_programada to delete.
     */
    where: clase_programadaWhereUniqueInput
  }

  /**
   * clase_programada deleteMany
   */
  export type clase_programadaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which clase_programadas to delete
     */
    where?: clase_programadaWhereInput
    /**
     * Limit how many clase_programadas to delete.
     */
    limit?: number
  }

  /**
   * clase_programada.horario
   */
  export type clase_programada$horarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    where?: horarioWhereInput
  }

  /**
   * clase_programada.materia
   */
  export type clase_programada$materiaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    where?: materiaWhereInput
  }

  /**
   * clase_programada.profesor
   */
  export type clase_programada$profesorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    where?: profesorWhereInput
  }

  /**
   * clase_programada.salon
   */
  export type clase_programada$salonArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    where?: salonWhereInput
  }

  /**
   * clase_programada.clase_registro
   */
  export type clase_programada$clase_registroArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    where?: clase_registroWhereInput
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    cursor?: clase_registroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_registroScalarFieldEnum | Clase_registroScalarFieldEnum[]
  }

  /**
   * clase_programada without action
   */
  export type clase_programadaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
  }


  /**
   * Model clase_registro
   */

  export type AggregateClase_registro = {
    _count: Clase_registroCountAggregateOutputType | null
    _avg: Clase_registroAvgAggregateOutputType | null
    _sum: Clase_registroSumAggregateOutputType | null
    _min: Clase_registroMinAggregateOutputType | null
    _max: Clase_registroMaxAggregateOutputType | null
  }

  export type Clase_registroAvgAggregateOutputType = {
    id: number | null
    clase_programada_id: number | null
    salon_apartado_id: number | null
    asistencia: number | null
  }

  export type Clase_registroSumAggregateOutputType = {
    id: number | null
    clase_programada_id: number | null
    salon_apartado_id: number | null
    asistencia: number | null
  }

  export type Clase_registroMinAggregateOutputType = {
    id: number | null
    fecha: Date | null
    clase_programada_id: number | null
    salon_apartado_id: number | null
    hora_llegada: Date | null
    hora_salida: Date | null
    actividad: string | null
    asistencia: number | null
  }

  export type Clase_registroMaxAggregateOutputType = {
    id: number | null
    fecha: Date | null
    clase_programada_id: number | null
    salon_apartado_id: number | null
    hora_llegada: Date | null
    hora_salida: Date | null
    actividad: string | null
    asistencia: number | null
  }

  export type Clase_registroCountAggregateOutputType = {
    id: number
    fecha: number
    clase_programada_id: number
    salon_apartado_id: number
    hora_llegada: number
    hora_salida: number
    actividad: number
    asistencia: number
    _all: number
  }


  export type Clase_registroAvgAggregateInputType = {
    id?: true
    clase_programada_id?: true
    salon_apartado_id?: true
    asistencia?: true
  }

  export type Clase_registroSumAggregateInputType = {
    id?: true
    clase_programada_id?: true
    salon_apartado_id?: true
    asistencia?: true
  }

  export type Clase_registroMinAggregateInputType = {
    id?: true
    fecha?: true
    clase_programada_id?: true
    salon_apartado_id?: true
    hora_llegada?: true
    hora_salida?: true
    actividad?: true
    asistencia?: true
  }

  export type Clase_registroMaxAggregateInputType = {
    id?: true
    fecha?: true
    clase_programada_id?: true
    salon_apartado_id?: true
    hora_llegada?: true
    hora_salida?: true
    actividad?: true
    asistencia?: true
  }

  export type Clase_registroCountAggregateInputType = {
    id?: true
    fecha?: true
    clase_programada_id?: true
    salon_apartado_id?: true
    hora_llegada?: true
    hora_salida?: true
    actividad?: true
    asistencia?: true
    _all?: true
  }

  export type Clase_registroAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which clase_registro to aggregate.
     */
    where?: clase_registroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_registros to fetch.
     */
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: clase_registroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned clase_registros
    **/
    _count?: true | Clase_registroCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Clase_registroAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Clase_registroSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Clase_registroMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Clase_registroMaxAggregateInputType
  }

  export type GetClase_registroAggregateType<T extends Clase_registroAggregateArgs> = {
        [P in keyof T & keyof AggregateClase_registro]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateClase_registro[P]>
      : GetScalarType<T[P], AggregateClase_registro[P]>
  }




  export type clase_registroGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: clase_registroWhereInput
    orderBy?: clase_registroOrderByWithAggregationInput | clase_registroOrderByWithAggregationInput[]
    by: Clase_registroScalarFieldEnum[] | Clase_registroScalarFieldEnum
    having?: clase_registroScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Clase_registroCountAggregateInputType | true
    _avg?: Clase_registroAvgAggregateInputType
    _sum?: Clase_registroSumAggregateInputType
    _min?: Clase_registroMinAggregateInputType
    _max?: Clase_registroMaxAggregateInputType
  }

  export type Clase_registroGroupByOutputType = {
    id: number
    fecha: Date | null
    clase_programada_id: number | null
    salon_apartado_id: number | null
    hora_llegada: Date | null
    hora_salida: Date | null
    actividad: string | null
    asistencia: number | null
    _count: Clase_registroCountAggregateOutputType | null
    _avg: Clase_registroAvgAggregateOutputType | null
    _sum: Clase_registroSumAggregateOutputType | null
    _min: Clase_registroMinAggregateOutputType | null
    _max: Clase_registroMaxAggregateOutputType | null
  }

  type GetClase_registroGroupByPayload<T extends clase_registroGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Clase_registroGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Clase_registroGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Clase_registroGroupByOutputType[P]>
            : GetScalarType<T[P], Clase_registroGroupByOutputType[P]>
        }
      >
    >


  export type clase_registroSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    clase_programada_id?: boolean
    salon_apartado_id?: boolean
    hora_llegada?: boolean
    hora_salida?: boolean
    actividad?: boolean
    asistencia?: boolean
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }, ExtArgs["result"]["clase_registro"]>

  export type clase_registroSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    clase_programada_id?: boolean
    salon_apartado_id?: boolean
    hora_llegada?: boolean
    hora_salida?: boolean
    actividad?: boolean
    asistencia?: boolean
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }, ExtArgs["result"]["clase_registro"]>

  export type clase_registroSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    clase_programada_id?: boolean
    salon_apartado_id?: boolean
    hora_llegada?: boolean
    hora_salida?: boolean
    actividad?: boolean
    asistencia?: boolean
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }, ExtArgs["result"]["clase_registro"]>

  export type clase_registroSelectScalar = {
    id?: boolean
    fecha?: boolean
    clase_programada_id?: boolean
    salon_apartado_id?: boolean
    hora_llegada?: boolean
    hora_salida?: boolean
    actividad?: boolean
    asistencia?: boolean
  }

  export type clase_registroOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fecha" | "clase_programada_id" | "salon_apartado_id" | "hora_llegada" | "hora_salida" | "actividad" | "asistencia", ExtArgs["result"]["clase_registro"]>
  export type clase_registroInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }
  export type clase_registroIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }
  export type clase_registroIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | clase_registro$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | clase_registro$salon_apartadoArgs<ExtArgs>
  }

  export type $clase_registroPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "clase_registro"
    objects: {
      clase_programada: Prisma.$clase_programadaPayload<ExtArgs> | null
      salon_apartado: Prisma.$salon_apartadoPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fecha: Date | null
      clase_programada_id: number | null
      salon_apartado_id: number | null
      hora_llegada: Date | null
      hora_salida: Date | null
      actividad: string | null
      asistencia: number | null
    }, ExtArgs["result"]["clase_registro"]>
    composites: {}
  }

  type clase_registroGetPayload<S extends boolean | null | undefined | clase_registroDefaultArgs> = $Result.GetResult<Prisma.$clase_registroPayload, S>

  type clase_registroCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<clase_registroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Clase_registroCountAggregateInputType | true
    }

  export interface clase_registroDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['clase_registro'], meta: { name: 'clase_registro' } }
    /**
     * Find zero or one Clase_registro that matches the filter.
     * @param {clase_registroFindUniqueArgs} args - Arguments to find a Clase_registro
     * @example
     * // Get one Clase_registro
     * const clase_registro = await prisma.clase_registro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends clase_registroFindUniqueArgs>(args: SelectSubset<T, clase_registroFindUniqueArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Clase_registro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {clase_registroFindUniqueOrThrowArgs} args - Arguments to find a Clase_registro
     * @example
     * // Get one Clase_registro
     * const clase_registro = await prisma.clase_registro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends clase_registroFindUniqueOrThrowArgs>(args: SelectSubset<T, clase_registroFindUniqueOrThrowArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Clase_registro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroFindFirstArgs} args - Arguments to find a Clase_registro
     * @example
     * // Get one Clase_registro
     * const clase_registro = await prisma.clase_registro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends clase_registroFindFirstArgs>(args?: SelectSubset<T, clase_registroFindFirstArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Clase_registro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroFindFirstOrThrowArgs} args - Arguments to find a Clase_registro
     * @example
     * // Get one Clase_registro
     * const clase_registro = await prisma.clase_registro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends clase_registroFindFirstOrThrowArgs>(args?: SelectSubset<T, clase_registroFindFirstOrThrowArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Clase_registros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Clase_registros
     * const clase_registros = await prisma.clase_registro.findMany()
     * 
     * // Get first 10 Clase_registros
     * const clase_registros = await prisma.clase_registro.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const clase_registroWithIdOnly = await prisma.clase_registro.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends clase_registroFindManyArgs>(args?: SelectSubset<T, clase_registroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Clase_registro.
     * @param {clase_registroCreateArgs} args - Arguments to create a Clase_registro.
     * @example
     * // Create one Clase_registro
     * const Clase_registro = await prisma.clase_registro.create({
     *   data: {
     *     // ... data to create a Clase_registro
     *   }
     * })
     * 
     */
    create<T extends clase_registroCreateArgs>(args: SelectSubset<T, clase_registroCreateArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Clase_registros.
     * @param {clase_registroCreateManyArgs} args - Arguments to create many Clase_registros.
     * @example
     * // Create many Clase_registros
     * const clase_registro = await prisma.clase_registro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends clase_registroCreateManyArgs>(args?: SelectSubset<T, clase_registroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Clase_registros and returns the data saved in the database.
     * @param {clase_registroCreateManyAndReturnArgs} args - Arguments to create many Clase_registros.
     * @example
     * // Create many Clase_registros
     * const clase_registro = await prisma.clase_registro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Clase_registros and only return the `id`
     * const clase_registroWithIdOnly = await prisma.clase_registro.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends clase_registroCreateManyAndReturnArgs>(args?: SelectSubset<T, clase_registroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Clase_registro.
     * @param {clase_registroDeleteArgs} args - Arguments to delete one Clase_registro.
     * @example
     * // Delete one Clase_registro
     * const Clase_registro = await prisma.clase_registro.delete({
     *   where: {
     *     // ... filter to delete one Clase_registro
     *   }
     * })
     * 
     */
    delete<T extends clase_registroDeleteArgs>(args: SelectSubset<T, clase_registroDeleteArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Clase_registro.
     * @param {clase_registroUpdateArgs} args - Arguments to update one Clase_registro.
     * @example
     * // Update one Clase_registro
     * const clase_registro = await prisma.clase_registro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends clase_registroUpdateArgs>(args: SelectSubset<T, clase_registroUpdateArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Clase_registros.
     * @param {clase_registroDeleteManyArgs} args - Arguments to filter Clase_registros to delete.
     * @example
     * // Delete a few Clase_registros
     * const { count } = await prisma.clase_registro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends clase_registroDeleteManyArgs>(args?: SelectSubset<T, clase_registroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clase_registros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Clase_registros
     * const clase_registro = await prisma.clase_registro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends clase_registroUpdateManyArgs>(args: SelectSubset<T, clase_registroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clase_registros and returns the data updated in the database.
     * @param {clase_registroUpdateManyAndReturnArgs} args - Arguments to update many Clase_registros.
     * @example
     * // Update many Clase_registros
     * const clase_registro = await prisma.clase_registro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Clase_registros and only return the `id`
     * const clase_registroWithIdOnly = await prisma.clase_registro.updateManyAndReturn({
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
    updateManyAndReturn<T extends clase_registroUpdateManyAndReturnArgs>(args: SelectSubset<T, clase_registroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Clase_registro.
     * @param {clase_registroUpsertArgs} args - Arguments to update or create a Clase_registro.
     * @example
     * // Update or create a Clase_registro
     * const clase_registro = await prisma.clase_registro.upsert({
     *   create: {
     *     // ... data to create a Clase_registro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Clase_registro we want to update
     *   }
     * })
     */
    upsert<T extends clase_registroUpsertArgs>(args: SelectSubset<T, clase_registroUpsertArgs<ExtArgs>>): Prisma__clase_registroClient<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Clase_registros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroCountArgs} args - Arguments to filter Clase_registros to count.
     * @example
     * // Count the number of Clase_registros
     * const count = await prisma.clase_registro.count({
     *   where: {
     *     // ... the filter for the Clase_registros we want to count
     *   }
     * })
    **/
    count<T extends clase_registroCountArgs>(
      args?: Subset<T, clase_registroCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Clase_registroCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Clase_registro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Clase_registroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Clase_registroAggregateArgs>(args: Subset<T, Clase_registroAggregateArgs>): Prisma.PrismaPromise<GetClase_registroAggregateType<T>>

    /**
     * Group by Clase_registro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {clase_registroGroupByArgs} args - Group by arguments.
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
      T extends clase_registroGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: clase_registroGroupByArgs['orderBy'] }
        : { orderBy?: clase_registroGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, clase_registroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClase_registroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the clase_registro model
   */
  readonly fields: clase_registroFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for clase_registro.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__clase_registroClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_programada<T extends clase_registro$clase_programadaArgs<ExtArgs> = {}>(args?: Subset<T, clase_registro$clase_programadaArgs<ExtArgs>>): Prisma__clase_programadaClient<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    salon_apartado<T extends clase_registro$salon_apartadoArgs<ExtArgs> = {}>(args?: Subset<T, clase_registro$salon_apartadoArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the clase_registro model
   */
  interface clase_registroFieldRefs {
    readonly id: FieldRef<"clase_registro", 'Int'>
    readonly fecha: FieldRef<"clase_registro", 'DateTime'>
    readonly clase_programada_id: FieldRef<"clase_registro", 'Int'>
    readonly salon_apartado_id: FieldRef<"clase_registro", 'Int'>
    readonly hora_llegada: FieldRef<"clase_registro", 'DateTime'>
    readonly hora_salida: FieldRef<"clase_registro", 'DateTime'>
    readonly actividad: FieldRef<"clase_registro", 'String'>
    readonly asistencia: FieldRef<"clase_registro", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * clase_registro findUnique
   */
  export type clase_registroFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter, which clase_registro to fetch.
     */
    where: clase_registroWhereUniqueInput
  }

  /**
   * clase_registro findUniqueOrThrow
   */
  export type clase_registroFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter, which clase_registro to fetch.
     */
    where: clase_registroWhereUniqueInput
  }

  /**
   * clase_registro findFirst
   */
  export type clase_registroFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter, which clase_registro to fetch.
     */
    where?: clase_registroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_registros to fetch.
     */
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for clase_registros.
     */
    cursor?: clase_registroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of clase_registros.
     */
    distinct?: Clase_registroScalarFieldEnum | Clase_registroScalarFieldEnum[]
  }

  /**
   * clase_registro findFirstOrThrow
   */
  export type clase_registroFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter, which clase_registro to fetch.
     */
    where?: clase_registroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_registros to fetch.
     */
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for clase_registros.
     */
    cursor?: clase_registroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_registros.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of clase_registros.
     */
    distinct?: Clase_registroScalarFieldEnum | Clase_registroScalarFieldEnum[]
  }

  /**
   * clase_registro findMany
   */
  export type clase_registroFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter, which clase_registros to fetch.
     */
    where?: clase_registroWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of clase_registros to fetch.
     */
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing clase_registros.
     */
    cursor?: clase_registroWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` clase_registros from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` clase_registros.
     */
    skip?: number
    distinct?: Clase_registroScalarFieldEnum | Clase_registroScalarFieldEnum[]
  }

  /**
   * clase_registro create
   */
  export type clase_registroCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * The data needed to create a clase_registro.
     */
    data?: XOR<clase_registroCreateInput, clase_registroUncheckedCreateInput>
  }

  /**
   * clase_registro createMany
   */
  export type clase_registroCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many clase_registros.
     */
    data: clase_registroCreateManyInput | clase_registroCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * clase_registro createManyAndReturn
   */
  export type clase_registroCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * The data used to create many clase_registros.
     */
    data: clase_registroCreateManyInput | clase_registroCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * clase_registro update
   */
  export type clase_registroUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * The data needed to update a clase_registro.
     */
    data: XOR<clase_registroUpdateInput, clase_registroUncheckedUpdateInput>
    /**
     * Choose, which clase_registro to update.
     */
    where: clase_registroWhereUniqueInput
  }

  /**
   * clase_registro updateMany
   */
  export type clase_registroUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update clase_registros.
     */
    data: XOR<clase_registroUpdateManyMutationInput, clase_registroUncheckedUpdateManyInput>
    /**
     * Filter which clase_registros to update
     */
    where?: clase_registroWhereInput
    /**
     * Limit how many clase_registros to update.
     */
    limit?: number
  }

  /**
   * clase_registro updateManyAndReturn
   */
  export type clase_registroUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * The data used to update clase_registros.
     */
    data: XOR<clase_registroUpdateManyMutationInput, clase_registroUncheckedUpdateManyInput>
    /**
     * Filter which clase_registros to update
     */
    where?: clase_registroWhereInput
    /**
     * Limit how many clase_registros to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * clase_registro upsert
   */
  export type clase_registroUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * The filter to search for the clase_registro to update in case it exists.
     */
    where: clase_registroWhereUniqueInput
    /**
     * In case the clase_registro found by the `where` argument doesn't exist, create a new clase_registro with this data.
     */
    create: XOR<clase_registroCreateInput, clase_registroUncheckedCreateInput>
    /**
     * In case the clase_registro was found with the provided `where` argument, update it with this data.
     */
    update: XOR<clase_registroUpdateInput, clase_registroUncheckedUpdateInput>
  }

  /**
   * clase_registro delete
   */
  export type clase_registroDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    /**
     * Filter which clase_registro to delete.
     */
    where: clase_registroWhereUniqueInput
  }

  /**
   * clase_registro deleteMany
   */
  export type clase_registroDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which clase_registros to delete
     */
    where?: clase_registroWhereInput
    /**
     * Limit how many clase_registros to delete.
     */
    limit?: number
  }

  /**
   * clase_registro.clase_programada
   */
  export type clase_registro$clase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    where?: clase_programadaWhereInput
  }

  /**
   * clase_registro.salon_apartado
   */
  export type clase_registro$salon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    where?: salon_apartadoWhereInput
  }

  /**
   * clase_registro without action
   */
  export type clase_registroDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
  }


  /**
   * Model horario
   */

  export type AggregateHorario = {
    _count: HorarioCountAggregateOutputType | null
    _avg: HorarioAvgAggregateOutputType | null
    _sum: HorarioSumAggregateOutputType | null
    _min: HorarioMinAggregateOutputType | null
    _max: HorarioMaxAggregateOutputType | null
  }

  export type HorarioAvgAggregateOutputType = {
    id: number | null
  }

  export type HorarioSumAggregateOutputType = {
    id: number | null
  }

  export type HorarioMinAggregateOutputType = {
    id: number | null
    hora_entrada: Date | null
    hora_salida: Date | null
  }

  export type HorarioMaxAggregateOutputType = {
    id: number | null
    hora_entrada: Date | null
    hora_salida: Date | null
  }

  export type HorarioCountAggregateOutputType = {
    id: number
    hora_entrada: number
    hora_salida: number
    _all: number
  }


  export type HorarioAvgAggregateInputType = {
    id?: true
  }

  export type HorarioSumAggregateInputType = {
    id?: true
  }

  export type HorarioMinAggregateInputType = {
    id?: true
    hora_entrada?: true
    hora_salida?: true
  }

  export type HorarioMaxAggregateInputType = {
    id?: true
    hora_entrada?: true
    hora_salida?: true
  }

  export type HorarioCountAggregateInputType = {
    id?: true
    hora_entrada?: true
    hora_salida?: true
    _all?: true
  }

  export type HorarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which horario to aggregate.
     */
    where?: horarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of horarios to fetch.
     */
    orderBy?: horarioOrderByWithRelationInput | horarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: horarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned horarios
    **/
    _count?: true | HorarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HorarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HorarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HorarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HorarioMaxAggregateInputType
  }

  export type GetHorarioAggregateType<T extends HorarioAggregateArgs> = {
        [P in keyof T & keyof AggregateHorario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHorario[P]>
      : GetScalarType<T[P], AggregateHorario[P]>
  }




  export type horarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: horarioWhereInput
    orderBy?: horarioOrderByWithAggregationInput | horarioOrderByWithAggregationInput[]
    by: HorarioScalarFieldEnum[] | HorarioScalarFieldEnum
    having?: horarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HorarioCountAggregateInputType | true
    _avg?: HorarioAvgAggregateInputType
    _sum?: HorarioSumAggregateInputType
    _min?: HorarioMinAggregateInputType
    _max?: HorarioMaxAggregateInputType
  }

  export type HorarioGroupByOutputType = {
    id: number
    hora_entrada: Date
    hora_salida: Date
    _count: HorarioCountAggregateOutputType | null
    _avg: HorarioAvgAggregateOutputType | null
    _sum: HorarioSumAggregateOutputType | null
    _min: HorarioMinAggregateOutputType | null
    _max: HorarioMaxAggregateOutputType | null
  }

  type GetHorarioGroupByPayload<T extends horarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HorarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HorarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HorarioGroupByOutputType[P]>
            : GetScalarType<T[P], HorarioGroupByOutputType[P]>
        }
      >
    >


  export type horarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hora_entrada?: boolean
    hora_salida?: boolean
    clase_programada?: boolean | horario$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | horario$salon_apartadoArgs<ExtArgs>
    _count?: boolean | HorarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["horario"]>

  export type horarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hora_entrada?: boolean
    hora_salida?: boolean
  }, ExtArgs["result"]["horario"]>

  export type horarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    hora_entrada?: boolean
    hora_salida?: boolean
  }, ExtArgs["result"]["horario"]>

  export type horarioSelectScalar = {
    id?: boolean
    hora_entrada?: boolean
    hora_salida?: boolean
  }

  export type horarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "hora_entrada" | "hora_salida", ExtArgs["result"]["horario"]>
  export type horarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | horario$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | horario$salon_apartadoArgs<ExtArgs>
    _count?: boolean | HorarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type horarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type horarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $horarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "horario"
    objects: {
      clase_programada: Prisma.$clase_programadaPayload<ExtArgs>[]
      salon_apartado: Prisma.$salon_apartadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      hora_entrada: Date
      hora_salida: Date
    }, ExtArgs["result"]["horario"]>
    composites: {}
  }

  type horarioGetPayload<S extends boolean | null | undefined | horarioDefaultArgs> = $Result.GetResult<Prisma.$horarioPayload, S>

  type horarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<horarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HorarioCountAggregateInputType | true
    }

  export interface horarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['horario'], meta: { name: 'horario' } }
    /**
     * Find zero or one Horario that matches the filter.
     * @param {horarioFindUniqueArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends horarioFindUniqueArgs>(args: SelectSubset<T, horarioFindUniqueArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Horario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {horarioFindUniqueOrThrowArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends horarioFindUniqueOrThrowArgs>(args: SelectSubset<T, horarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Horario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioFindFirstArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends horarioFindFirstArgs>(args?: SelectSubset<T, horarioFindFirstArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Horario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioFindFirstOrThrowArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends horarioFindFirstOrThrowArgs>(args?: SelectSubset<T, horarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Horarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Horarios
     * const horarios = await prisma.horario.findMany()
     * 
     * // Get first 10 Horarios
     * const horarios = await prisma.horario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const horarioWithIdOnly = await prisma.horario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends horarioFindManyArgs>(args?: SelectSubset<T, horarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Horario.
     * @param {horarioCreateArgs} args - Arguments to create a Horario.
     * @example
     * // Create one Horario
     * const Horario = await prisma.horario.create({
     *   data: {
     *     // ... data to create a Horario
     *   }
     * })
     * 
     */
    create<T extends horarioCreateArgs>(args: SelectSubset<T, horarioCreateArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Horarios.
     * @param {horarioCreateManyArgs} args - Arguments to create many Horarios.
     * @example
     * // Create many Horarios
     * const horario = await prisma.horario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends horarioCreateManyArgs>(args?: SelectSubset<T, horarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Horarios and returns the data saved in the database.
     * @param {horarioCreateManyAndReturnArgs} args - Arguments to create many Horarios.
     * @example
     * // Create many Horarios
     * const horario = await prisma.horario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Horarios and only return the `id`
     * const horarioWithIdOnly = await prisma.horario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends horarioCreateManyAndReturnArgs>(args?: SelectSubset<T, horarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Horario.
     * @param {horarioDeleteArgs} args - Arguments to delete one Horario.
     * @example
     * // Delete one Horario
     * const Horario = await prisma.horario.delete({
     *   where: {
     *     // ... filter to delete one Horario
     *   }
     * })
     * 
     */
    delete<T extends horarioDeleteArgs>(args: SelectSubset<T, horarioDeleteArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Horario.
     * @param {horarioUpdateArgs} args - Arguments to update one Horario.
     * @example
     * // Update one Horario
     * const horario = await prisma.horario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends horarioUpdateArgs>(args: SelectSubset<T, horarioUpdateArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Horarios.
     * @param {horarioDeleteManyArgs} args - Arguments to filter Horarios to delete.
     * @example
     * // Delete a few Horarios
     * const { count } = await prisma.horario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends horarioDeleteManyArgs>(args?: SelectSubset<T, horarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Horarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Horarios
     * const horario = await prisma.horario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends horarioUpdateManyArgs>(args: SelectSubset<T, horarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Horarios and returns the data updated in the database.
     * @param {horarioUpdateManyAndReturnArgs} args - Arguments to update many Horarios.
     * @example
     * // Update many Horarios
     * const horario = await prisma.horario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Horarios and only return the `id`
     * const horarioWithIdOnly = await prisma.horario.updateManyAndReturn({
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
    updateManyAndReturn<T extends horarioUpdateManyAndReturnArgs>(args: SelectSubset<T, horarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Horario.
     * @param {horarioUpsertArgs} args - Arguments to update or create a Horario.
     * @example
     * // Update or create a Horario
     * const horario = await prisma.horario.upsert({
     *   create: {
     *     // ... data to create a Horario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Horario we want to update
     *   }
     * })
     */
    upsert<T extends horarioUpsertArgs>(args: SelectSubset<T, horarioUpsertArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Horarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioCountArgs} args - Arguments to filter Horarios to count.
     * @example
     * // Count the number of Horarios
     * const count = await prisma.horario.count({
     *   where: {
     *     // ... the filter for the Horarios we want to count
     *   }
     * })
    **/
    count<T extends horarioCountArgs>(
      args?: Subset<T, horarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HorarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Horario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HorarioAggregateArgs>(args: Subset<T, HorarioAggregateArgs>): Prisma.PrismaPromise<GetHorarioAggregateType<T>>

    /**
     * Group by Horario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {horarioGroupByArgs} args - Group by arguments.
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
      T extends horarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: horarioGroupByArgs['orderBy'] }
        : { orderBy?: horarioGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, horarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHorarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the horario model
   */
  readonly fields: horarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for horario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__horarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_programada<T extends horario$clase_programadaArgs<ExtArgs> = {}>(args?: Subset<T, horario$clase_programadaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    salon_apartado<T extends horario$salon_apartadoArgs<ExtArgs> = {}>(args?: Subset<T, horario$salon_apartadoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the horario model
   */
  interface horarioFieldRefs {
    readonly id: FieldRef<"horario", 'Int'>
    readonly hora_entrada: FieldRef<"horario", 'DateTime'>
    readonly hora_salida: FieldRef<"horario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * horario findUnique
   */
  export type horarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter, which horario to fetch.
     */
    where: horarioWhereUniqueInput
  }

  /**
   * horario findUniqueOrThrow
   */
  export type horarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter, which horario to fetch.
     */
    where: horarioWhereUniqueInput
  }

  /**
   * horario findFirst
   */
  export type horarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter, which horario to fetch.
     */
    where?: horarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of horarios to fetch.
     */
    orderBy?: horarioOrderByWithRelationInput | horarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for horarios.
     */
    cursor?: horarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of horarios.
     */
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * horario findFirstOrThrow
   */
  export type horarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter, which horario to fetch.
     */
    where?: horarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of horarios to fetch.
     */
    orderBy?: horarioOrderByWithRelationInput | horarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for horarios.
     */
    cursor?: horarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of horarios.
     */
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * horario findMany
   */
  export type horarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter, which horarios to fetch.
     */
    where?: horarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of horarios to fetch.
     */
    orderBy?: horarioOrderByWithRelationInput | horarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing horarios.
     */
    cursor?: horarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` horarios.
     */
    skip?: number
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * horario create
   */
  export type horarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * The data needed to create a horario.
     */
    data: XOR<horarioCreateInput, horarioUncheckedCreateInput>
  }

  /**
   * horario createMany
   */
  export type horarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many horarios.
     */
    data: horarioCreateManyInput | horarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * horario createManyAndReturn
   */
  export type horarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * The data used to create many horarios.
     */
    data: horarioCreateManyInput | horarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * horario update
   */
  export type horarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * The data needed to update a horario.
     */
    data: XOR<horarioUpdateInput, horarioUncheckedUpdateInput>
    /**
     * Choose, which horario to update.
     */
    where: horarioWhereUniqueInput
  }

  /**
   * horario updateMany
   */
  export type horarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update horarios.
     */
    data: XOR<horarioUpdateManyMutationInput, horarioUncheckedUpdateManyInput>
    /**
     * Filter which horarios to update
     */
    where?: horarioWhereInput
    /**
     * Limit how many horarios to update.
     */
    limit?: number
  }

  /**
   * horario updateManyAndReturn
   */
  export type horarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * The data used to update horarios.
     */
    data: XOR<horarioUpdateManyMutationInput, horarioUncheckedUpdateManyInput>
    /**
     * Filter which horarios to update
     */
    where?: horarioWhereInput
    /**
     * Limit how many horarios to update.
     */
    limit?: number
  }

  /**
   * horario upsert
   */
  export type horarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * The filter to search for the horario to update in case it exists.
     */
    where: horarioWhereUniqueInput
    /**
     * In case the horario found by the `where` argument doesn't exist, create a new horario with this data.
     */
    create: XOR<horarioCreateInput, horarioUncheckedCreateInput>
    /**
     * In case the horario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<horarioUpdateInput, horarioUncheckedUpdateInput>
  }

  /**
   * horario delete
   */
  export type horarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    /**
     * Filter which horario to delete.
     */
    where: horarioWhereUniqueInput
  }

  /**
   * horario deleteMany
   */
  export type horarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which horarios to delete
     */
    where?: horarioWhereInput
    /**
     * Limit how many horarios to delete.
     */
    limit?: number
  }

  /**
   * horario.clase_programada
   */
  export type horario$clase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    where?: clase_programadaWhereInput
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    cursor?: clase_programadaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * horario.salon_apartado
   */
  export type horario$salon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    where?: salon_apartadoWhereInput
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    cursor?: salon_apartadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * horario without action
   */
  export type horarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
  }


  /**
   * Model materia
   */

  export type AggregateMateria = {
    _count: MateriaCountAggregateOutputType | null
    _avg: MateriaAvgAggregateOutputType | null
    _sum: MateriaSumAggregateOutputType | null
    _min: MateriaMinAggregateOutputType | null
    _max: MateriaMaxAggregateOutputType | null
  }

  export type MateriaAvgAggregateOutputType = {
    id: number | null
    alumnos_inscritos: number | null
  }

  export type MateriaSumAggregateOutputType = {
    id: number | null
    alumnos_inscritos: number | null
  }

  export type MateriaMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    alumnos_inscritos: number | null
    modalidad: string | null
  }

  export type MateriaMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    alumnos_inscritos: number | null
    modalidad: string | null
  }

  export type MateriaCountAggregateOutputType = {
    id: number
    nombre: number
    alumnos_inscritos: number
    modalidad: number
    _all: number
  }


  export type MateriaAvgAggregateInputType = {
    id?: true
    alumnos_inscritos?: true
  }

  export type MateriaSumAggregateInputType = {
    id?: true
    alumnos_inscritos?: true
  }

  export type MateriaMinAggregateInputType = {
    id?: true
    nombre?: true
    alumnos_inscritos?: true
    modalidad?: true
  }

  export type MateriaMaxAggregateInputType = {
    id?: true
    nombre?: true
    alumnos_inscritos?: true
    modalidad?: true
  }

  export type MateriaCountAggregateInputType = {
    id?: true
    nombre?: true
    alumnos_inscritos?: true
    modalidad?: true
    _all?: true
  }

  export type MateriaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which materia to aggregate.
     */
    where?: materiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of materias to fetch.
     */
    orderBy?: materiaOrderByWithRelationInput | materiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: materiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned materias
    **/
    _count?: true | MateriaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MateriaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MateriaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MateriaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MateriaMaxAggregateInputType
  }

  export type GetMateriaAggregateType<T extends MateriaAggregateArgs> = {
        [P in keyof T & keyof AggregateMateria]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMateria[P]>
      : GetScalarType<T[P], AggregateMateria[P]>
  }




  export type materiaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: materiaWhereInput
    orderBy?: materiaOrderByWithAggregationInput | materiaOrderByWithAggregationInput[]
    by: MateriaScalarFieldEnum[] | MateriaScalarFieldEnum
    having?: materiaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MateriaCountAggregateInputType | true
    _avg?: MateriaAvgAggregateInputType
    _sum?: MateriaSumAggregateInputType
    _min?: MateriaMinAggregateInputType
    _max?: MateriaMaxAggregateInputType
  }

  export type MateriaGroupByOutputType = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    _count: MateriaCountAggregateOutputType | null
    _avg: MateriaAvgAggregateOutputType | null
    _sum: MateriaSumAggregateOutputType | null
    _min: MateriaMinAggregateOutputType | null
    _max: MateriaMaxAggregateOutputType | null
  }

  type GetMateriaGroupByPayload<T extends materiaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MateriaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MateriaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MateriaGroupByOutputType[P]>
            : GetScalarType<T[P], MateriaGroupByOutputType[P]>
        }
      >
    >


  export type materiaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    alumnos_inscritos?: boolean
    modalidad?: boolean
    clase_programada?: boolean | materia$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | materia$salon_apartadoArgs<ExtArgs>
    _count?: boolean | MateriaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materia"]>

  export type materiaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    alumnos_inscritos?: boolean
    modalidad?: boolean
  }, ExtArgs["result"]["materia"]>

  export type materiaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    alumnos_inscritos?: boolean
    modalidad?: boolean
  }, ExtArgs["result"]["materia"]>

  export type materiaSelectScalar = {
    id?: boolean
    nombre?: boolean
    alumnos_inscritos?: boolean
    modalidad?: boolean
  }

  export type materiaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "alumnos_inscritos" | "modalidad", ExtArgs["result"]["materia"]>
  export type materiaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | materia$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | materia$salon_apartadoArgs<ExtArgs>
    _count?: boolean | MateriaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type materiaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type materiaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $materiaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "materia"
    objects: {
      clase_programada: Prisma.$clase_programadaPayload<ExtArgs>[]
      salon_apartado: Prisma.$salon_apartadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      alumnos_inscritos: number
      modalidad: string
    }, ExtArgs["result"]["materia"]>
    composites: {}
  }

  type materiaGetPayload<S extends boolean | null | undefined | materiaDefaultArgs> = $Result.GetResult<Prisma.$materiaPayload, S>

  type materiaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<materiaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MateriaCountAggregateInputType | true
    }

  export interface materiaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['materia'], meta: { name: 'materia' } }
    /**
     * Find zero or one Materia that matches the filter.
     * @param {materiaFindUniqueArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends materiaFindUniqueArgs>(args: SelectSubset<T, materiaFindUniqueArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Materia that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {materiaFindUniqueOrThrowArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends materiaFindUniqueOrThrowArgs>(args: SelectSubset<T, materiaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaFindFirstArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends materiaFindFirstArgs>(args?: SelectSubset<T, materiaFindFirstArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaFindFirstOrThrowArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends materiaFindFirstOrThrowArgs>(args?: SelectSubset<T, materiaFindFirstOrThrowArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Materias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Materias
     * const materias = await prisma.materia.findMany()
     * 
     * // Get first 10 Materias
     * const materias = await prisma.materia.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materiaWithIdOnly = await prisma.materia.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends materiaFindManyArgs>(args?: SelectSubset<T, materiaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Materia.
     * @param {materiaCreateArgs} args - Arguments to create a Materia.
     * @example
     * // Create one Materia
     * const Materia = await prisma.materia.create({
     *   data: {
     *     // ... data to create a Materia
     *   }
     * })
     * 
     */
    create<T extends materiaCreateArgs>(args: SelectSubset<T, materiaCreateArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Materias.
     * @param {materiaCreateManyArgs} args - Arguments to create many Materias.
     * @example
     * // Create many Materias
     * const materia = await prisma.materia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends materiaCreateManyArgs>(args?: SelectSubset<T, materiaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Materias and returns the data saved in the database.
     * @param {materiaCreateManyAndReturnArgs} args - Arguments to create many Materias.
     * @example
     * // Create many Materias
     * const materia = await prisma.materia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Materias and only return the `id`
     * const materiaWithIdOnly = await prisma.materia.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends materiaCreateManyAndReturnArgs>(args?: SelectSubset<T, materiaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Materia.
     * @param {materiaDeleteArgs} args - Arguments to delete one Materia.
     * @example
     * // Delete one Materia
     * const Materia = await prisma.materia.delete({
     *   where: {
     *     // ... filter to delete one Materia
     *   }
     * })
     * 
     */
    delete<T extends materiaDeleteArgs>(args: SelectSubset<T, materiaDeleteArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Materia.
     * @param {materiaUpdateArgs} args - Arguments to update one Materia.
     * @example
     * // Update one Materia
     * const materia = await prisma.materia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends materiaUpdateArgs>(args: SelectSubset<T, materiaUpdateArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Materias.
     * @param {materiaDeleteManyArgs} args - Arguments to filter Materias to delete.
     * @example
     * // Delete a few Materias
     * const { count } = await prisma.materia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends materiaDeleteManyArgs>(args?: SelectSubset<T, materiaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Materias
     * const materia = await prisma.materia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends materiaUpdateManyArgs>(args: SelectSubset<T, materiaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materias and returns the data updated in the database.
     * @param {materiaUpdateManyAndReturnArgs} args - Arguments to update many Materias.
     * @example
     * // Update many Materias
     * const materia = await prisma.materia.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Materias and only return the `id`
     * const materiaWithIdOnly = await prisma.materia.updateManyAndReturn({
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
    updateManyAndReturn<T extends materiaUpdateManyAndReturnArgs>(args: SelectSubset<T, materiaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Materia.
     * @param {materiaUpsertArgs} args - Arguments to update or create a Materia.
     * @example
     * // Update or create a Materia
     * const materia = await prisma.materia.upsert({
     *   create: {
     *     // ... data to create a Materia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Materia we want to update
     *   }
     * })
     */
    upsert<T extends materiaUpsertArgs>(args: SelectSubset<T, materiaUpsertArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Materias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaCountArgs} args - Arguments to filter Materias to count.
     * @example
     * // Count the number of Materias
     * const count = await prisma.materia.count({
     *   where: {
     *     // ... the filter for the Materias we want to count
     *   }
     * })
    **/
    count<T extends materiaCountArgs>(
      args?: Subset<T, materiaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MateriaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Materia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MateriaAggregateArgs>(args: Subset<T, MateriaAggregateArgs>): Prisma.PrismaPromise<GetMateriaAggregateType<T>>

    /**
     * Group by Materia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {materiaGroupByArgs} args - Group by arguments.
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
      T extends materiaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: materiaGroupByArgs['orderBy'] }
        : { orderBy?: materiaGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, materiaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMateriaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the materia model
   */
  readonly fields: materiaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for materia.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__materiaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_programada<T extends materia$clase_programadaArgs<ExtArgs> = {}>(args?: Subset<T, materia$clase_programadaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    salon_apartado<T extends materia$salon_apartadoArgs<ExtArgs> = {}>(args?: Subset<T, materia$salon_apartadoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the materia model
   */
  interface materiaFieldRefs {
    readonly id: FieldRef<"materia", 'Int'>
    readonly nombre: FieldRef<"materia", 'String'>
    readonly alumnos_inscritos: FieldRef<"materia", 'Int'>
    readonly modalidad: FieldRef<"materia", 'String'>
  }
    

  // Custom InputTypes
  /**
   * materia findUnique
   */
  export type materiaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter, which materia to fetch.
     */
    where: materiaWhereUniqueInput
  }

  /**
   * materia findUniqueOrThrow
   */
  export type materiaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter, which materia to fetch.
     */
    where: materiaWhereUniqueInput
  }

  /**
   * materia findFirst
   */
  export type materiaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter, which materia to fetch.
     */
    where?: materiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of materias to fetch.
     */
    orderBy?: materiaOrderByWithRelationInput | materiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for materias.
     */
    cursor?: materiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of materias.
     */
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * materia findFirstOrThrow
   */
  export type materiaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter, which materia to fetch.
     */
    where?: materiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of materias to fetch.
     */
    orderBy?: materiaOrderByWithRelationInput | materiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for materias.
     */
    cursor?: materiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of materias.
     */
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * materia findMany
   */
  export type materiaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter, which materias to fetch.
     */
    where?: materiaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of materias to fetch.
     */
    orderBy?: materiaOrderByWithRelationInput | materiaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing materias.
     */
    cursor?: materiaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` materias.
     */
    skip?: number
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * materia create
   */
  export type materiaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * The data needed to create a materia.
     */
    data: XOR<materiaCreateInput, materiaUncheckedCreateInput>
  }

  /**
   * materia createMany
   */
  export type materiaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many materias.
     */
    data: materiaCreateManyInput | materiaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * materia createManyAndReturn
   */
  export type materiaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * The data used to create many materias.
     */
    data: materiaCreateManyInput | materiaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * materia update
   */
  export type materiaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * The data needed to update a materia.
     */
    data: XOR<materiaUpdateInput, materiaUncheckedUpdateInput>
    /**
     * Choose, which materia to update.
     */
    where: materiaWhereUniqueInput
  }

  /**
   * materia updateMany
   */
  export type materiaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update materias.
     */
    data: XOR<materiaUpdateManyMutationInput, materiaUncheckedUpdateManyInput>
    /**
     * Filter which materias to update
     */
    where?: materiaWhereInput
    /**
     * Limit how many materias to update.
     */
    limit?: number
  }

  /**
   * materia updateManyAndReturn
   */
  export type materiaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * The data used to update materias.
     */
    data: XOR<materiaUpdateManyMutationInput, materiaUncheckedUpdateManyInput>
    /**
     * Filter which materias to update
     */
    where?: materiaWhereInput
    /**
     * Limit how many materias to update.
     */
    limit?: number
  }

  /**
   * materia upsert
   */
  export type materiaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * The filter to search for the materia to update in case it exists.
     */
    where: materiaWhereUniqueInput
    /**
     * In case the materia found by the `where` argument doesn't exist, create a new materia with this data.
     */
    create: XOR<materiaCreateInput, materiaUncheckedCreateInput>
    /**
     * In case the materia was found with the provided `where` argument, update it with this data.
     */
    update: XOR<materiaUpdateInput, materiaUncheckedUpdateInput>
  }

  /**
   * materia delete
   */
  export type materiaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    /**
     * Filter which materia to delete.
     */
    where: materiaWhereUniqueInput
  }

  /**
   * materia deleteMany
   */
  export type materiaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which materias to delete
     */
    where?: materiaWhereInput
    /**
     * Limit how many materias to delete.
     */
    limit?: number
  }

  /**
   * materia.clase_programada
   */
  export type materia$clase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    where?: clase_programadaWhereInput
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    cursor?: clase_programadaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * materia.salon_apartado
   */
  export type materia$salon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    where?: salon_apartadoWhereInput
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    cursor?: salon_apartadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * materia without action
   */
  export type materiaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
  }


  /**
   * Model profesor
   */

  export type AggregateProfesor = {
    _count: ProfesorCountAggregateOutputType | null
    _avg: ProfesorAvgAggregateOutputType | null
    _sum: ProfesorSumAggregateOutputType | null
    _min: ProfesorMinAggregateOutputType | null
    _max: ProfesorMaxAggregateOutputType | null
  }

  export type ProfesorAvgAggregateOutputType = {
    id: number | null
  }

  export type ProfesorSumAggregateOutputType = {
    id: number | null
  }

  export type ProfesorMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    paterno: string | null
    materno: string | null
  }

  export type ProfesorMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    paterno: string | null
    materno: string | null
  }

  export type ProfesorCountAggregateOutputType = {
    id: number
    nombre: number
    paterno: number
    materno: number
    _all: number
  }


  export type ProfesorAvgAggregateInputType = {
    id?: true
  }

  export type ProfesorSumAggregateInputType = {
    id?: true
  }

  export type ProfesorMinAggregateInputType = {
    id?: true
    nombre?: true
    paterno?: true
    materno?: true
  }

  export type ProfesorMaxAggregateInputType = {
    id?: true
    nombre?: true
    paterno?: true
    materno?: true
  }

  export type ProfesorCountAggregateInputType = {
    id?: true
    nombre?: true
    paterno?: true
    materno?: true
    _all?: true
  }

  export type ProfesorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which profesor to aggregate.
     */
    where?: profesorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profesors to fetch.
     */
    orderBy?: profesorOrderByWithRelationInput | profesorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: profesorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profesors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profesors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned profesors
    **/
    _count?: true | ProfesorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProfesorAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProfesorSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProfesorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProfesorMaxAggregateInputType
  }

  export type GetProfesorAggregateType<T extends ProfesorAggregateArgs> = {
        [P in keyof T & keyof AggregateProfesor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProfesor[P]>
      : GetScalarType<T[P], AggregateProfesor[P]>
  }




  export type profesorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: profesorWhereInput
    orderBy?: profesorOrderByWithAggregationInput | profesorOrderByWithAggregationInput[]
    by: ProfesorScalarFieldEnum[] | ProfesorScalarFieldEnum
    having?: profesorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProfesorCountAggregateInputType | true
    _avg?: ProfesorAvgAggregateInputType
    _sum?: ProfesorSumAggregateInputType
    _min?: ProfesorMinAggregateInputType
    _max?: ProfesorMaxAggregateInputType
  }

  export type ProfesorGroupByOutputType = {
    id: number
    nombre: string
    paterno: string
    materno: string
    _count: ProfesorCountAggregateOutputType | null
    _avg: ProfesorAvgAggregateOutputType | null
    _sum: ProfesorSumAggregateOutputType | null
    _min: ProfesorMinAggregateOutputType | null
    _max: ProfesorMaxAggregateOutputType | null
  }

  type GetProfesorGroupByPayload<T extends profesorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProfesorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProfesorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProfesorGroupByOutputType[P]>
            : GetScalarType<T[P], ProfesorGroupByOutputType[P]>
        }
      >
    >


  export type profesorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    paterno?: boolean
    materno?: boolean
    clase_programada?: boolean | profesor$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | profesor$salon_apartadoArgs<ExtArgs>
    _count?: boolean | ProfesorCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profesor"]>

  export type profesorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    paterno?: boolean
    materno?: boolean
  }, ExtArgs["result"]["profesor"]>

  export type profesorSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    paterno?: boolean
    materno?: boolean
  }, ExtArgs["result"]["profesor"]>

  export type profesorSelectScalar = {
    id?: boolean
    nombre?: boolean
    paterno?: boolean
    materno?: boolean
  }

  export type profesorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "paterno" | "materno", ExtArgs["result"]["profesor"]>
  export type profesorInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | profesor$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | profesor$salon_apartadoArgs<ExtArgs>
    _count?: boolean | ProfesorCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type profesorIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type profesorIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $profesorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "profesor"
    objects: {
      clase_programada: Prisma.$clase_programadaPayload<ExtArgs>[]
      salon_apartado: Prisma.$salon_apartadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      paterno: string
      materno: string
    }, ExtArgs["result"]["profesor"]>
    composites: {}
  }

  type profesorGetPayload<S extends boolean | null | undefined | profesorDefaultArgs> = $Result.GetResult<Prisma.$profesorPayload, S>

  type profesorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<profesorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProfesorCountAggregateInputType | true
    }

  export interface profesorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['profesor'], meta: { name: 'profesor' } }
    /**
     * Find zero or one Profesor that matches the filter.
     * @param {profesorFindUniqueArgs} args - Arguments to find a Profesor
     * @example
     * // Get one Profesor
     * const profesor = await prisma.profesor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends profesorFindUniqueArgs>(args: SelectSubset<T, profesorFindUniqueArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Profesor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {profesorFindUniqueOrThrowArgs} args - Arguments to find a Profesor
     * @example
     * // Get one Profesor
     * const profesor = await prisma.profesor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends profesorFindUniqueOrThrowArgs>(args: SelectSubset<T, profesorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profesor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorFindFirstArgs} args - Arguments to find a Profesor
     * @example
     * // Get one Profesor
     * const profesor = await prisma.profesor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends profesorFindFirstArgs>(args?: SelectSubset<T, profesorFindFirstArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profesor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorFindFirstOrThrowArgs} args - Arguments to find a Profesor
     * @example
     * // Get one Profesor
     * const profesor = await prisma.profesor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends profesorFindFirstOrThrowArgs>(args?: SelectSubset<T, profesorFindFirstOrThrowArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Profesors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Profesors
     * const profesors = await prisma.profesor.findMany()
     * 
     * // Get first 10 Profesors
     * const profesors = await prisma.profesor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const profesorWithIdOnly = await prisma.profesor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends profesorFindManyArgs>(args?: SelectSubset<T, profesorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Profesor.
     * @param {profesorCreateArgs} args - Arguments to create a Profesor.
     * @example
     * // Create one Profesor
     * const Profesor = await prisma.profesor.create({
     *   data: {
     *     // ... data to create a Profesor
     *   }
     * })
     * 
     */
    create<T extends profesorCreateArgs>(args: SelectSubset<T, profesorCreateArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Profesors.
     * @param {profesorCreateManyArgs} args - Arguments to create many Profesors.
     * @example
     * // Create many Profesors
     * const profesor = await prisma.profesor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends profesorCreateManyArgs>(args?: SelectSubset<T, profesorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Profesors and returns the data saved in the database.
     * @param {profesorCreateManyAndReturnArgs} args - Arguments to create many Profesors.
     * @example
     * // Create many Profesors
     * const profesor = await prisma.profesor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Profesors and only return the `id`
     * const profesorWithIdOnly = await prisma.profesor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends profesorCreateManyAndReturnArgs>(args?: SelectSubset<T, profesorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Profesor.
     * @param {profesorDeleteArgs} args - Arguments to delete one Profesor.
     * @example
     * // Delete one Profesor
     * const Profesor = await prisma.profesor.delete({
     *   where: {
     *     // ... filter to delete one Profesor
     *   }
     * })
     * 
     */
    delete<T extends profesorDeleteArgs>(args: SelectSubset<T, profesorDeleteArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Profesor.
     * @param {profesorUpdateArgs} args - Arguments to update one Profesor.
     * @example
     * // Update one Profesor
     * const profesor = await prisma.profesor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends profesorUpdateArgs>(args: SelectSubset<T, profesorUpdateArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Profesors.
     * @param {profesorDeleteManyArgs} args - Arguments to filter Profesors to delete.
     * @example
     * // Delete a few Profesors
     * const { count } = await prisma.profesor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends profesorDeleteManyArgs>(args?: SelectSubset<T, profesorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profesors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Profesors
     * const profesor = await prisma.profesor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends profesorUpdateManyArgs>(args: SelectSubset<T, profesorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profesors and returns the data updated in the database.
     * @param {profesorUpdateManyAndReturnArgs} args - Arguments to update many Profesors.
     * @example
     * // Update many Profesors
     * const profesor = await prisma.profesor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Profesors and only return the `id`
     * const profesorWithIdOnly = await prisma.profesor.updateManyAndReturn({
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
    updateManyAndReturn<T extends profesorUpdateManyAndReturnArgs>(args: SelectSubset<T, profesorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Profesor.
     * @param {profesorUpsertArgs} args - Arguments to update or create a Profesor.
     * @example
     * // Update or create a Profesor
     * const profesor = await prisma.profesor.upsert({
     *   create: {
     *     // ... data to create a Profesor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Profesor we want to update
     *   }
     * })
     */
    upsert<T extends profesorUpsertArgs>(args: SelectSubset<T, profesorUpsertArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Profesors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorCountArgs} args - Arguments to filter Profesors to count.
     * @example
     * // Count the number of Profesors
     * const count = await prisma.profesor.count({
     *   where: {
     *     // ... the filter for the Profesors we want to count
     *   }
     * })
    **/
    count<T extends profesorCountArgs>(
      args?: Subset<T, profesorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProfesorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Profesor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfesorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProfesorAggregateArgs>(args: Subset<T, ProfesorAggregateArgs>): Prisma.PrismaPromise<GetProfesorAggregateType<T>>

    /**
     * Group by Profesor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {profesorGroupByArgs} args - Group by arguments.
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
      T extends profesorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: profesorGroupByArgs['orderBy'] }
        : { orderBy?: profesorGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, profesorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfesorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the profesor model
   */
  readonly fields: profesorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for profesor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__profesorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_programada<T extends profesor$clase_programadaArgs<ExtArgs> = {}>(args?: Subset<T, profesor$clase_programadaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    salon_apartado<T extends profesor$salon_apartadoArgs<ExtArgs> = {}>(args?: Subset<T, profesor$salon_apartadoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the profesor model
   */
  interface profesorFieldRefs {
    readonly id: FieldRef<"profesor", 'Int'>
    readonly nombre: FieldRef<"profesor", 'String'>
    readonly paterno: FieldRef<"profesor", 'String'>
    readonly materno: FieldRef<"profesor", 'String'>
  }
    

  // Custom InputTypes
  /**
   * profesor findUnique
   */
  export type profesorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter, which profesor to fetch.
     */
    where: profesorWhereUniqueInput
  }

  /**
   * profesor findUniqueOrThrow
   */
  export type profesorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter, which profesor to fetch.
     */
    where: profesorWhereUniqueInput
  }

  /**
   * profesor findFirst
   */
  export type profesorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter, which profesor to fetch.
     */
    where?: profesorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profesors to fetch.
     */
    orderBy?: profesorOrderByWithRelationInput | profesorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for profesors.
     */
    cursor?: profesorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profesors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profesors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of profesors.
     */
    distinct?: ProfesorScalarFieldEnum | ProfesorScalarFieldEnum[]
  }

  /**
   * profesor findFirstOrThrow
   */
  export type profesorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter, which profesor to fetch.
     */
    where?: profesorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profesors to fetch.
     */
    orderBy?: profesorOrderByWithRelationInput | profesorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for profesors.
     */
    cursor?: profesorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profesors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profesors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of profesors.
     */
    distinct?: ProfesorScalarFieldEnum | ProfesorScalarFieldEnum[]
  }

  /**
   * profesor findMany
   */
  export type profesorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter, which profesors to fetch.
     */
    where?: profesorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of profesors to fetch.
     */
    orderBy?: profesorOrderByWithRelationInput | profesorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing profesors.
     */
    cursor?: profesorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` profesors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` profesors.
     */
    skip?: number
    distinct?: ProfesorScalarFieldEnum | ProfesorScalarFieldEnum[]
  }

  /**
   * profesor create
   */
  export type profesorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * The data needed to create a profesor.
     */
    data: XOR<profesorCreateInput, profesorUncheckedCreateInput>
  }

  /**
   * profesor createMany
   */
  export type profesorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many profesors.
     */
    data: profesorCreateManyInput | profesorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * profesor createManyAndReturn
   */
  export type profesorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * The data used to create many profesors.
     */
    data: profesorCreateManyInput | profesorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * profesor update
   */
  export type profesorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * The data needed to update a profesor.
     */
    data: XOR<profesorUpdateInput, profesorUncheckedUpdateInput>
    /**
     * Choose, which profesor to update.
     */
    where: profesorWhereUniqueInput
  }

  /**
   * profesor updateMany
   */
  export type profesorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update profesors.
     */
    data: XOR<profesorUpdateManyMutationInput, profesorUncheckedUpdateManyInput>
    /**
     * Filter which profesors to update
     */
    where?: profesorWhereInput
    /**
     * Limit how many profesors to update.
     */
    limit?: number
  }

  /**
   * profesor updateManyAndReturn
   */
  export type profesorUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * The data used to update profesors.
     */
    data: XOR<profesorUpdateManyMutationInput, profesorUncheckedUpdateManyInput>
    /**
     * Filter which profesors to update
     */
    where?: profesorWhereInput
    /**
     * Limit how many profesors to update.
     */
    limit?: number
  }

  /**
   * profesor upsert
   */
  export type profesorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * The filter to search for the profesor to update in case it exists.
     */
    where: profesorWhereUniqueInput
    /**
     * In case the profesor found by the `where` argument doesn't exist, create a new profesor with this data.
     */
    create: XOR<profesorCreateInput, profesorUncheckedCreateInput>
    /**
     * In case the profesor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<profesorUpdateInput, profesorUncheckedUpdateInput>
  }

  /**
   * profesor delete
   */
  export type profesorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    /**
     * Filter which profesor to delete.
     */
    where: profesorWhereUniqueInput
  }

  /**
   * profesor deleteMany
   */
  export type profesorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which profesors to delete
     */
    where?: profesorWhereInput
    /**
     * Limit how many profesors to delete.
     */
    limit?: number
  }

  /**
   * profesor.clase_programada
   */
  export type profesor$clase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    where?: clase_programadaWhereInput
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    cursor?: clase_programadaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * profesor.salon_apartado
   */
  export type profesor$salon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    where?: salon_apartadoWhereInput
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    cursor?: salon_apartadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * profesor without action
   */
  export type profesorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
  }


  /**
   * Model salon
   */

  export type AggregateSalon = {
    _count: SalonCountAggregateOutputType | null
    _avg: SalonAvgAggregateOutputType | null
    _sum: SalonSumAggregateOutputType | null
    _min: SalonMinAggregateOutputType | null
    _max: SalonMaxAggregateOutputType | null
  }

  export type SalonAvgAggregateOutputType = {
    id: number | null
  }

  export type SalonSumAggregateOutputType = {
    id: number | null
  }

  export type SalonMinAggregateOutputType = {
    id: number | null
    nombre: string | null
  }

  export type SalonMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
  }

  export type SalonCountAggregateOutputType = {
    id: number
    nombre: number
    _all: number
  }


  export type SalonAvgAggregateInputType = {
    id?: true
  }

  export type SalonSumAggregateInputType = {
    id?: true
  }

  export type SalonMinAggregateInputType = {
    id?: true
    nombre?: true
  }

  export type SalonMaxAggregateInputType = {
    id?: true
    nombre?: true
  }

  export type SalonCountAggregateInputType = {
    id?: true
    nombre?: true
    _all?: true
  }

  export type SalonAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salon to aggregate.
     */
    where?: salonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salons to fetch.
     */
    orderBy?: salonOrderByWithRelationInput | salonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: salonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned salons
    **/
    _count?: true | SalonCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SalonAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SalonSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SalonMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SalonMaxAggregateInputType
  }

  export type GetSalonAggregateType<T extends SalonAggregateArgs> = {
        [P in keyof T & keyof AggregateSalon]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSalon[P]>
      : GetScalarType<T[P], AggregateSalon[P]>
  }




  export type salonGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salonWhereInput
    orderBy?: salonOrderByWithAggregationInput | salonOrderByWithAggregationInput[]
    by: SalonScalarFieldEnum[] | SalonScalarFieldEnum
    having?: salonScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SalonCountAggregateInputType | true
    _avg?: SalonAvgAggregateInputType
    _sum?: SalonSumAggregateInputType
    _min?: SalonMinAggregateInputType
    _max?: SalonMaxAggregateInputType
  }

  export type SalonGroupByOutputType = {
    id: number
    nombre: string
    _count: SalonCountAggregateOutputType | null
    _avg: SalonAvgAggregateOutputType | null
    _sum: SalonSumAggregateOutputType | null
    _min: SalonMinAggregateOutputType | null
    _max: SalonMaxAggregateOutputType | null
  }

  type GetSalonGroupByPayload<T extends salonGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SalonGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SalonGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SalonGroupByOutputType[P]>
            : GetScalarType<T[P], SalonGroupByOutputType[P]>
        }
      >
    >


  export type salonSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    clase_programada?: boolean | salon$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | salon$salon_apartadoArgs<ExtArgs>
    _count?: boolean | SalonCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["salon"]>

  export type salonSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["salon"]>

  export type salonSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["salon"]>

  export type salonSelectScalar = {
    id?: boolean
    nombre?: boolean
  }

  export type salonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre", ExtArgs["result"]["salon"]>
  export type salonInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_programada?: boolean | salon$clase_programadaArgs<ExtArgs>
    salon_apartado?: boolean | salon$salon_apartadoArgs<ExtArgs>
    _count?: boolean | SalonCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type salonIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type salonIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $salonPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "salon"
    objects: {
      clase_programada: Prisma.$clase_programadaPayload<ExtArgs>[]
      salon_apartado: Prisma.$salon_apartadoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
    }, ExtArgs["result"]["salon"]>
    composites: {}
  }

  type salonGetPayload<S extends boolean | null | undefined | salonDefaultArgs> = $Result.GetResult<Prisma.$salonPayload, S>

  type salonCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<salonFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SalonCountAggregateInputType | true
    }

  export interface salonDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['salon'], meta: { name: 'salon' } }
    /**
     * Find zero or one Salon that matches the filter.
     * @param {salonFindUniqueArgs} args - Arguments to find a Salon
     * @example
     * // Get one Salon
     * const salon = await prisma.salon.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends salonFindUniqueArgs>(args: SelectSubset<T, salonFindUniqueArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Salon that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {salonFindUniqueOrThrowArgs} args - Arguments to find a Salon
     * @example
     * // Get one Salon
     * const salon = await prisma.salon.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends salonFindUniqueOrThrowArgs>(args: SelectSubset<T, salonFindUniqueOrThrowArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonFindFirstArgs} args - Arguments to find a Salon
     * @example
     * // Get one Salon
     * const salon = await prisma.salon.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends salonFindFirstArgs>(args?: SelectSubset<T, salonFindFirstArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salon that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonFindFirstOrThrowArgs} args - Arguments to find a Salon
     * @example
     * // Get one Salon
     * const salon = await prisma.salon.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends salonFindFirstOrThrowArgs>(args?: SelectSubset<T, salonFindFirstOrThrowArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Salons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Salons
     * const salons = await prisma.salon.findMany()
     * 
     * // Get first 10 Salons
     * const salons = await prisma.salon.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const salonWithIdOnly = await prisma.salon.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends salonFindManyArgs>(args?: SelectSubset<T, salonFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Salon.
     * @param {salonCreateArgs} args - Arguments to create a Salon.
     * @example
     * // Create one Salon
     * const Salon = await prisma.salon.create({
     *   data: {
     *     // ... data to create a Salon
     *   }
     * })
     * 
     */
    create<T extends salonCreateArgs>(args: SelectSubset<T, salonCreateArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Salons.
     * @param {salonCreateManyArgs} args - Arguments to create many Salons.
     * @example
     * // Create many Salons
     * const salon = await prisma.salon.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends salonCreateManyArgs>(args?: SelectSubset<T, salonCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Salons and returns the data saved in the database.
     * @param {salonCreateManyAndReturnArgs} args - Arguments to create many Salons.
     * @example
     * // Create many Salons
     * const salon = await prisma.salon.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Salons and only return the `id`
     * const salonWithIdOnly = await prisma.salon.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends salonCreateManyAndReturnArgs>(args?: SelectSubset<T, salonCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Salon.
     * @param {salonDeleteArgs} args - Arguments to delete one Salon.
     * @example
     * // Delete one Salon
     * const Salon = await prisma.salon.delete({
     *   where: {
     *     // ... filter to delete one Salon
     *   }
     * })
     * 
     */
    delete<T extends salonDeleteArgs>(args: SelectSubset<T, salonDeleteArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Salon.
     * @param {salonUpdateArgs} args - Arguments to update one Salon.
     * @example
     * // Update one Salon
     * const salon = await prisma.salon.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends salonUpdateArgs>(args: SelectSubset<T, salonUpdateArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Salons.
     * @param {salonDeleteManyArgs} args - Arguments to filter Salons to delete.
     * @example
     * // Delete a few Salons
     * const { count } = await prisma.salon.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends salonDeleteManyArgs>(args?: SelectSubset<T, salonDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Salons
     * const salon = await prisma.salon.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends salonUpdateManyArgs>(args: SelectSubset<T, salonUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salons and returns the data updated in the database.
     * @param {salonUpdateManyAndReturnArgs} args - Arguments to update many Salons.
     * @example
     * // Update many Salons
     * const salon = await prisma.salon.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Salons and only return the `id`
     * const salonWithIdOnly = await prisma.salon.updateManyAndReturn({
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
    updateManyAndReturn<T extends salonUpdateManyAndReturnArgs>(args: SelectSubset<T, salonUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Salon.
     * @param {salonUpsertArgs} args - Arguments to update or create a Salon.
     * @example
     * // Update or create a Salon
     * const salon = await prisma.salon.upsert({
     *   create: {
     *     // ... data to create a Salon
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Salon we want to update
     *   }
     * })
     */
    upsert<T extends salonUpsertArgs>(args: SelectSubset<T, salonUpsertArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Salons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonCountArgs} args - Arguments to filter Salons to count.
     * @example
     * // Count the number of Salons
     * const count = await prisma.salon.count({
     *   where: {
     *     // ... the filter for the Salons we want to count
     *   }
     * })
    **/
    count<T extends salonCountArgs>(
      args?: Subset<T, salonCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SalonCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Salon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SalonAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SalonAggregateArgs>(args: Subset<T, SalonAggregateArgs>): Prisma.PrismaPromise<GetSalonAggregateType<T>>

    /**
     * Group by Salon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salonGroupByArgs} args - Group by arguments.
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
      T extends salonGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: salonGroupByArgs['orderBy'] }
        : { orderBy?: salonGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, salonGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalonGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the salon model
   */
  readonly fields: salonFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for salon.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__salonClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_programada<T extends salon$clase_programadaArgs<ExtArgs> = {}>(args?: Subset<T, salon$clase_programadaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_programadaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    salon_apartado<T extends salon$salon_apartadoArgs<ExtArgs> = {}>(args?: Subset<T, salon$salon_apartadoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the salon model
   */
  interface salonFieldRefs {
    readonly id: FieldRef<"salon", 'Int'>
    readonly nombre: FieldRef<"salon", 'String'>
  }
    

  // Custom InputTypes
  /**
   * salon findUnique
   */
  export type salonFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter, which salon to fetch.
     */
    where: salonWhereUniqueInput
  }

  /**
   * salon findUniqueOrThrow
   */
  export type salonFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter, which salon to fetch.
     */
    where: salonWhereUniqueInput
  }

  /**
   * salon findFirst
   */
  export type salonFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter, which salon to fetch.
     */
    where?: salonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salons to fetch.
     */
    orderBy?: salonOrderByWithRelationInput | salonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salons.
     */
    cursor?: salonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salons.
     */
    distinct?: SalonScalarFieldEnum | SalonScalarFieldEnum[]
  }

  /**
   * salon findFirstOrThrow
   */
  export type salonFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter, which salon to fetch.
     */
    where?: salonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salons to fetch.
     */
    orderBy?: salonOrderByWithRelationInput | salonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salons.
     */
    cursor?: salonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salons.
     */
    distinct?: SalonScalarFieldEnum | SalonScalarFieldEnum[]
  }

  /**
   * salon findMany
   */
  export type salonFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter, which salons to fetch.
     */
    where?: salonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salons to fetch.
     */
    orderBy?: salonOrderByWithRelationInput | salonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing salons.
     */
    cursor?: salonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salons.
     */
    skip?: number
    distinct?: SalonScalarFieldEnum | SalonScalarFieldEnum[]
  }

  /**
   * salon create
   */
  export type salonCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * The data needed to create a salon.
     */
    data: XOR<salonCreateInput, salonUncheckedCreateInput>
  }

  /**
   * salon createMany
   */
  export type salonCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many salons.
     */
    data: salonCreateManyInput | salonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * salon createManyAndReturn
   */
  export type salonCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * The data used to create many salons.
     */
    data: salonCreateManyInput | salonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * salon update
   */
  export type salonUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * The data needed to update a salon.
     */
    data: XOR<salonUpdateInput, salonUncheckedUpdateInput>
    /**
     * Choose, which salon to update.
     */
    where: salonWhereUniqueInput
  }

  /**
   * salon updateMany
   */
  export type salonUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update salons.
     */
    data: XOR<salonUpdateManyMutationInput, salonUncheckedUpdateManyInput>
    /**
     * Filter which salons to update
     */
    where?: salonWhereInput
    /**
     * Limit how many salons to update.
     */
    limit?: number
  }

  /**
   * salon updateManyAndReturn
   */
  export type salonUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * The data used to update salons.
     */
    data: XOR<salonUpdateManyMutationInput, salonUncheckedUpdateManyInput>
    /**
     * Filter which salons to update
     */
    where?: salonWhereInput
    /**
     * Limit how many salons to update.
     */
    limit?: number
  }

  /**
   * salon upsert
   */
  export type salonUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * The filter to search for the salon to update in case it exists.
     */
    where: salonWhereUniqueInput
    /**
     * In case the salon found by the `where` argument doesn't exist, create a new salon with this data.
     */
    create: XOR<salonCreateInput, salonUncheckedCreateInput>
    /**
     * In case the salon was found with the provided `where` argument, update it with this data.
     */
    update: XOR<salonUpdateInput, salonUncheckedUpdateInput>
  }

  /**
   * salon delete
   */
  export type salonDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    /**
     * Filter which salon to delete.
     */
    where: salonWhereUniqueInput
  }

  /**
   * salon deleteMany
   */
  export type salonDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salons to delete
     */
    where?: salonWhereInput
    /**
     * Limit how many salons to delete.
     */
    limit?: number
  }

  /**
   * salon.clase_programada
   */
  export type salon$clase_programadaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_programada
     */
    select?: clase_programadaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_programada
     */
    omit?: clase_programadaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_programadaInclude<ExtArgs> | null
    where?: clase_programadaWhereInput
    orderBy?: clase_programadaOrderByWithRelationInput | clase_programadaOrderByWithRelationInput[]
    cursor?: clase_programadaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_programadaScalarFieldEnum | Clase_programadaScalarFieldEnum[]
  }

  /**
   * salon.salon_apartado
   */
  export type salon$salon_apartadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    where?: salon_apartadoWhereInput
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    cursor?: salon_apartadoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * salon without action
   */
  export type salonDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
  }


  /**
   * Model salon_apartado
   */

  export type AggregateSalon_apartado = {
    _count: Salon_apartadoCountAggregateOutputType | null
    _avg: Salon_apartadoAvgAggregateOutputType | null
    _sum: Salon_apartadoSumAggregateOutputType | null
    _min: Salon_apartadoMinAggregateOutputType | null
    _max: Salon_apartadoMaxAggregateOutputType | null
  }

  export type Salon_apartadoAvgAggregateOutputType = {
    id: number | null
    horario_id: number | null
    salon_id: number | null
    profesor_id: number | null
    materia_id: number | null
    alumno: number | null
  }

  export type Salon_apartadoSumAggregateOutputType = {
    id: number | null
    horario_id: number | null
    salon_id: number | null
    profesor_id: number | null
    materia_id: number | null
    alumno: number | null
  }

  export type Salon_apartadoMinAggregateOutputType = {
    id: number | null
    fecha: Date | null
    horario_id: number | null
    salon_id: number | null
    profesor_id: number | null
    materia_id: number | null
    alumno: number | null
  }

  export type Salon_apartadoMaxAggregateOutputType = {
    id: number | null
    fecha: Date | null
    horario_id: number | null
    salon_id: number | null
    profesor_id: number | null
    materia_id: number | null
    alumno: number | null
  }

  export type Salon_apartadoCountAggregateOutputType = {
    id: number
    fecha: number
    horario_id: number
    salon_id: number
    profesor_id: number
    materia_id: number
    alumno: number
    _all: number
  }


  export type Salon_apartadoAvgAggregateInputType = {
    id?: true
    horario_id?: true
    salon_id?: true
    profesor_id?: true
    materia_id?: true
    alumno?: true
  }

  export type Salon_apartadoSumAggregateInputType = {
    id?: true
    horario_id?: true
    salon_id?: true
    profesor_id?: true
    materia_id?: true
    alumno?: true
  }

  export type Salon_apartadoMinAggregateInputType = {
    id?: true
    fecha?: true
    horario_id?: true
    salon_id?: true
    profesor_id?: true
    materia_id?: true
    alumno?: true
  }

  export type Salon_apartadoMaxAggregateInputType = {
    id?: true
    fecha?: true
    horario_id?: true
    salon_id?: true
    profesor_id?: true
    materia_id?: true
    alumno?: true
  }

  export type Salon_apartadoCountAggregateInputType = {
    id?: true
    fecha?: true
    horario_id?: true
    salon_id?: true
    profesor_id?: true
    materia_id?: true
    alumno?: true
    _all?: true
  }

  export type Salon_apartadoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salon_apartado to aggregate.
     */
    where?: salon_apartadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salon_apartados to fetch.
     */
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: salon_apartadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salon_apartados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salon_apartados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned salon_apartados
    **/
    _count?: true | Salon_apartadoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Salon_apartadoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Salon_apartadoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Salon_apartadoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Salon_apartadoMaxAggregateInputType
  }

  export type GetSalon_apartadoAggregateType<T extends Salon_apartadoAggregateArgs> = {
        [P in keyof T & keyof AggregateSalon_apartado]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSalon_apartado[P]>
      : GetScalarType<T[P], AggregateSalon_apartado[P]>
  }




  export type salon_apartadoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salon_apartadoWhereInput
    orderBy?: salon_apartadoOrderByWithAggregationInput | salon_apartadoOrderByWithAggregationInput[]
    by: Salon_apartadoScalarFieldEnum[] | Salon_apartadoScalarFieldEnum
    having?: salon_apartadoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Salon_apartadoCountAggregateInputType | true
    _avg?: Salon_apartadoAvgAggregateInputType
    _sum?: Salon_apartadoSumAggregateInputType
    _min?: Salon_apartadoMinAggregateInputType
    _max?: Salon_apartadoMaxAggregateInputType
  }

  export type Salon_apartadoGroupByOutputType = {
    id: number
    fecha: Date
    horario_id: number | null
    salon_id: number | null
    profesor_id: number | null
    materia_id: number | null
    alumno: number
    _count: Salon_apartadoCountAggregateOutputType | null
    _avg: Salon_apartadoAvgAggregateOutputType | null
    _sum: Salon_apartadoSumAggregateOutputType | null
    _min: Salon_apartadoMinAggregateOutputType | null
    _max: Salon_apartadoMaxAggregateOutputType | null
  }

  type GetSalon_apartadoGroupByPayload<T extends salon_apartadoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Salon_apartadoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Salon_apartadoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Salon_apartadoGroupByOutputType[P]>
            : GetScalarType<T[P], Salon_apartadoGroupByOutputType[P]>
        }
      >
    >


  export type salon_apartadoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    horario_id?: boolean
    salon_id?: boolean
    profesor_id?: boolean
    materia_id?: boolean
    alumno?: boolean
    clase_registro?: boolean | salon_apartado$clase_registroArgs<ExtArgs>
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
    _count?: boolean | Salon_apartadoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["salon_apartado"]>

  export type salon_apartadoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    horario_id?: boolean
    salon_id?: boolean
    profesor_id?: boolean
    materia_id?: boolean
    alumno?: boolean
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
  }, ExtArgs["result"]["salon_apartado"]>

  export type salon_apartadoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    horario_id?: boolean
    salon_id?: boolean
    profesor_id?: boolean
    materia_id?: boolean
    alumno?: boolean
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
  }, ExtArgs["result"]["salon_apartado"]>

  export type salon_apartadoSelectScalar = {
    id?: boolean
    fecha?: boolean
    horario_id?: boolean
    salon_id?: boolean
    profesor_id?: boolean
    materia_id?: boolean
    alumno?: boolean
  }

  export type salon_apartadoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fecha" | "horario_id" | "salon_id" | "profesor_id" | "materia_id" | "alumno", ExtArgs["result"]["salon_apartado"]>
  export type salon_apartadoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    clase_registro?: boolean | salon_apartado$clase_registroArgs<ExtArgs>
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
    _count?: boolean | Salon_apartadoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type salon_apartadoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
  }
  export type salon_apartadoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horario?: boolean | salon_apartado$horarioArgs<ExtArgs>
    materia?: boolean | salon_apartado$materiaArgs<ExtArgs>
    profesor?: boolean | salon_apartado$profesorArgs<ExtArgs>
    salon?: boolean | salon_apartado$salonArgs<ExtArgs>
  }

  export type $salon_apartadoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "salon_apartado"
    objects: {
      clase_registro: Prisma.$clase_registroPayload<ExtArgs>[]
      horario: Prisma.$horarioPayload<ExtArgs> | null
      materia: Prisma.$materiaPayload<ExtArgs> | null
      profesor: Prisma.$profesorPayload<ExtArgs> | null
      salon: Prisma.$salonPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fecha: Date
      horario_id: number | null
      salon_id: number | null
      profesor_id: number | null
      materia_id: number | null
      alumno: number
    }, ExtArgs["result"]["salon_apartado"]>
    composites: {}
  }

  type salon_apartadoGetPayload<S extends boolean | null | undefined | salon_apartadoDefaultArgs> = $Result.GetResult<Prisma.$salon_apartadoPayload, S>

  type salon_apartadoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<salon_apartadoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Salon_apartadoCountAggregateInputType | true
    }

  export interface salon_apartadoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['salon_apartado'], meta: { name: 'salon_apartado' } }
    /**
     * Find zero or one Salon_apartado that matches the filter.
     * @param {salon_apartadoFindUniqueArgs} args - Arguments to find a Salon_apartado
     * @example
     * // Get one Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends salon_apartadoFindUniqueArgs>(args: SelectSubset<T, salon_apartadoFindUniqueArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Salon_apartado that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {salon_apartadoFindUniqueOrThrowArgs} args - Arguments to find a Salon_apartado
     * @example
     * // Get one Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends salon_apartadoFindUniqueOrThrowArgs>(args: SelectSubset<T, salon_apartadoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salon_apartado that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoFindFirstArgs} args - Arguments to find a Salon_apartado
     * @example
     * // Get one Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends salon_apartadoFindFirstArgs>(args?: SelectSubset<T, salon_apartadoFindFirstArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salon_apartado that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoFindFirstOrThrowArgs} args - Arguments to find a Salon_apartado
     * @example
     * // Get one Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends salon_apartadoFindFirstOrThrowArgs>(args?: SelectSubset<T, salon_apartadoFindFirstOrThrowArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Salon_apartados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Salon_apartados
     * const salon_apartados = await prisma.salon_apartado.findMany()
     * 
     * // Get first 10 Salon_apartados
     * const salon_apartados = await prisma.salon_apartado.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const salon_apartadoWithIdOnly = await prisma.salon_apartado.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends salon_apartadoFindManyArgs>(args?: SelectSubset<T, salon_apartadoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Salon_apartado.
     * @param {salon_apartadoCreateArgs} args - Arguments to create a Salon_apartado.
     * @example
     * // Create one Salon_apartado
     * const Salon_apartado = await prisma.salon_apartado.create({
     *   data: {
     *     // ... data to create a Salon_apartado
     *   }
     * })
     * 
     */
    create<T extends salon_apartadoCreateArgs>(args: SelectSubset<T, salon_apartadoCreateArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Salon_apartados.
     * @param {salon_apartadoCreateManyArgs} args - Arguments to create many Salon_apartados.
     * @example
     * // Create many Salon_apartados
     * const salon_apartado = await prisma.salon_apartado.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends salon_apartadoCreateManyArgs>(args?: SelectSubset<T, salon_apartadoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Salon_apartados and returns the data saved in the database.
     * @param {salon_apartadoCreateManyAndReturnArgs} args - Arguments to create many Salon_apartados.
     * @example
     * // Create many Salon_apartados
     * const salon_apartado = await prisma.salon_apartado.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Salon_apartados and only return the `id`
     * const salon_apartadoWithIdOnly = await prisma.salon_apartado.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends salon_apartadoCreateManyAndReturnArgs>(args?: SelectSubset<T, salon_apartadoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Salon_apartado.
     * @param {salon_apartadoDeleteArgs} args - Arguments to delete one Salon_apartado.
     * @example
     * // Delete one Salon_apartado
     * const Salon_apartado = await prisma.salon_apartado.delete({
     *   where: {
     *     // ... filter to delete one Salon_apartado
     *   }
     * })
     * 
     */
    delete<T extends salon_apartadoDeleteArgs>(args: SelectSubset<T, salon_apartadoDeleteArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Salon_apartado.
     * @param {salon_apartadoUpdateArgs} args - Arguments to update one Salon_apartado.
     * @example
     * // Update one Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends salon_apartadoUpdateArgs>(args: SelectSubset<T, salon_apartadoUpdateArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Salon_apartados.
     * @param {salon_apartadoDeleteManyArgs} args - Arguments to filter Salon_apartados to delete.
     * @example
     * // Delete a few Salon_apartados
     * const { count } = await prisma.salon_apartado.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends salon_apartadoDeleteManyArgs>(args?: SelectSubset<T, salon_apartadoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salon_apartados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Salon_apartados
     * const salon_apartado = await prisma.salon_apartado.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends salon_apartadoUpdateManyArgs>(args: SelectSubset<T, salon_apartadoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salon_apartados and returns the data updated in the database.
     * @param {salon_apartadoUpdateManyAndReturnArgs} args - Arguments to update many Salon_apartados.
     * @example
     * // Update many Salon_apartados
     * const salon_apartado = await prisma.salon_apartado.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Salon_apartados and only return the `id`
     * const salon_apartadoWithIdOnly = await prisma.salon_apartado.updateManyAndReturn({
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
    updateManyAndReturn<T extends salon_apartadoUpdateManyAndReturnArgs>(args: SelectSubset<T, salon_apartadoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Salon_apartado.
     * @param {salon_apartadoUpsertArgs} args - Arguments to update or create a Salon_apartado.
     * @example
     * // Update or create a Salon_apartado
     * const salon_apartado = await prisma.salon_apartado.upsert({
     *   create: {
     *     // ... data to create a Salon_apartado
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Salon_apartado we want to update
     *   }
     * })
     */
    upsert<T extends salon_apartadoUpsertArgs>(args: SelectSubset<T, salon_apartadoUpsertArgs<ExtArgs>>): Prisma__salon_apartadoClient<$Result.GetResult<Prisma.$salon_apartadoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Salon_apartados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoCountArgs} args - Arguments to filter Salon_apartados to count.
     * @example
     * // Count the number of Salon_apartados
     * const count = await prisma.salon_apartado.count({
     *   where: {
     *     // ... the filter for the Salon_apartados we want to count
     *   }
     * })
    **/
    count<T extends salon_apartadoCountArgs>(
      args?: Subset<T, salon_apartadoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Salon_apartadoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Salon_apartado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Salon_apartadoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Salon_apartadoAggregateArgs>(args: Subset<T, Salon_apartadoAggregateArgs>): Prisma.PrismaPromise<GetSalon_apartadoAggregateType<T>>

    /**
     * Group by Salon_apartado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salon_apartadoGroupByArgs} args - Group by arguments.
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
      T extends salon_apartadoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: salon_apartadoGroupByArgs['orderBy'] }
        : { orderBy?: salon_apartadoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, salon_apartadoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalon_apartadoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the salon_apartado model
   */
  readonly fields: salon_apartadoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for salon_apartado.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__salon_apartadoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    clase_registro<T extends salon_apartado$clase_registroArgs<ExtArgs> = {}>(args?: Subset<T, salon_apartado$clase_registroArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$clase_registroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    horario<T extends salon_apartado$horarioArgs<ExtArgs> = {}>(args?: Subset<T, salon_apartado$horarioArgs<ExtArgs>>): Prisma__horarioClient<$Result.GetResult<Prisma.$horarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    materia<T extends salon_apartado$materiaArgs<ExtArgs> = {}>(args?: Subset<T, salon_apartado$materiaArgs<ExtArgs>>): Prisma__materiaClient<$Result.GetResult<Prisma.$materiaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    profesor<T extends salon_apartado$profesorArgs<ExtArgs> = {}>(args?: Subset<T, salon_apartado$profesorArgs<ExtArgs>>): Prisma__profesorClient<$Result.GetResult<Prisma.$profesorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    salon<T extends salon_apartado$salonArgs<ExtArgs> = {}>(args?: Subset<T, salon_apartado$salonArgs<ExtArgs>>): Prisma__salonClient<$Result.GetResult<Prisma.$salonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the salon_apartado model
   */
  interface salon_apartadoFieldRefs {
    readonly id: FieldRef<"salon_apartado", 'Int'>
    readonly fecha: FieldRef<"salon_apartado", 'DateTime'>
    readonly horario_id: FieldRef<"salon_apartado", 'Int'>
    readonly salon_id: FieldRef<"salon_apartado", 'Int'>
    readonly profesor_id: FieldRef<"salon_apartado", 'Int'>
    readonly materia_id: FieldRef<"salon_apartado", 'Int'>
    readonly alumno: FieldRef<"salon_apartado", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * salon_apartado findUnique
   */
  export type salon_apartadoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter, which salon_apartado to fetch.
     */
    where: salon_apartadoWhereUniqueInput
  }

  /**
   * salon_apartado findUniqueOrThrow
   */
  export type salon_apartadoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter, which salon_apartado to fetch.
     */
    where: salon_apartadoWhereUniqueInput
  }

  /**
   * salon_apartado findFirst
   */
  export type salon_apartadoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter, which salon_apartado to fetch.
     */
    where?: salon_apartadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salon_apartados to fetch.
     */
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salon_apartados.
     */
    cursor?: salon_apartadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salon_apartados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salon_apartados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salon_apartados.
     */
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * salon_apartado findFirstOrThrow
   */
  export type salon_apartadoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter, which salon_apartado to fetch.
     */
    where?: salon_apartadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salon_apartados to fetch.
     */
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salon_apartados.
     */
    cursor?: salon_apartadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salon_apartados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salon_apartados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salon_apartados.
     */
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * salon_apartado findMany
   */
  export type salon_apartadoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter, which salon_apartados to fetch.
     */
    where?: salon_apartadoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salon_apartados to fetch.
     */
    orderBy?: salon_apartadoOrderByWithRelationInput | salon_apartadoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing salon_apartados.
     */
    cursor?: salon_apartadoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salon_apartados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salon_apartados.
     */
    skip?: number
    distinct?: Salon_apartadoScalarFieldEnum | Salon_apartadoScalarFieldEnum[]
  }

  /**
   * salon_apartado create
   */
  export type salon_apartadoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * The data needed to create a salon_apartado.
     */
    data: XOR<salon_apartadoCreateInput, salon_apartadoUncheckedCreateInput>
  }

  /**
   * salon_apartado createMany
   */
  export type salon_apartadoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many salon_apartados.
     */
    data: salon_apartadoCreateManyInput | salon_apartadoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * salon_apartado createManyAndReturn
   */
  export type salon_apartadoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * The data used to create many salon_apartados.
     */
    data: salon_apartadoCreateManyInput | salon_apartadoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * salon_apartado update
   */
  export type salon_apartadoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * The data needed to update a salon_apartado.
     */
    data: XOR<salon_apartadoUpdateInput, salon_apartadoUncheckedUpdateInput>
    /**
     * Choose, which salon_apartado to update.
     */
    where: salon_apartadoWhereUniqueInput
  }

  /**
   * salon_apartado updateMany
   */
  export type salon_apartadoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update salon_apartados.
     */
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyInput>
    /**
     * Filter which salon_apartados to update
     */
    where?: salon_apartadoWhereInput
    /**
     * Limit how many salon_apartados to update.
     */
    limit?: number
  }

  /**
   * salon_apartado updateManyAndReturn
   */
  export type salon_apartadoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * The data used to update salon_apartados.
     */
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyInput>
    /**
     * Filter which salon_apartados to update
     */
    where?: salon_apartadoWhereInput
    /**
     * Limit how many salon_apartados to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * salon_apartado upsert
   */
  export type salon_apartadoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * The filter to search for the salon_apartado to update in case it exists.
     */
    where: salon_apartadoWhereUniqueInput
    /**
     * In case the salon_apartado found by the `where` argument doesn't exist, create a new salon_apartado with this data.
     */
    create: XOR<salon_apartadoCreateInput, salon_apartadoUncheckedCreateInput>
    /**
     * In case the salon_apartado was found with the provided `where` argument, update it with this data.
     */
    update: XOR<salon_apartadoUpdateInput, salon_apartadoUncheckedUpdateInput>
  }

  /**
   * salon_apartado delete
   */
  export type salon_apartadoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
    /**
     * Filter which salon_apartado to delete.
     */
    where: salon_apartadoWhereUniqueInput
  }

  /**
   * salon_apartado deleteMany
   */
  export type salon_apartadoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salon_apartados to delete
     */
    where?: salon_apartadoWhereInput
    /**
     * Limit how many salon_apartados to delete.
     */
    limit?: number
  }

  /**
   * salon_apartado.clase_registro
   */
  export type salon_apartado$clase_registroArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the clase_registro
     */
    select?: clase_registroSelect<ExtArgs> | null
    /**
     * Omit specific fields from the clase_registro
     */
    omit?: clase_registroOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: clase_registroInclude<ExtArgs> | null
    where?: clase_registroWhereInput
    orderBy?: clase_registroOrderByWithRelationInput | clase_registroOrderByWithRelationInput[]
    cursor?: clase_registroWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Clase_registroScalarFieldEnum | Clase_registroScalarFieldEnum[]
  }

  /**
   * salon_apartado.horario
   */
  export type salon_apartado$horarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the horario
     */
    select?: horarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the horario
     */
    omit?: horarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: horarioInclude<ExtArgs> | null
    where?: horarioWhereInput
  }

  /**
   * salon_apartado.materia
   */
  export type salon_apartado$materiaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the materia
     */
    select?: materiaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the materia
     */
    omit?: materiaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: materiaInclude<ExtArgs> | null
    where?: materiaWhereInput
  }

  /**
   * salon_apartado.profesor
   */
  export type salon_apartado$profesorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the profesor
     */
    select?: profesorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the profesor
     */
    omit?: profesorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: profesorInclude<ExtArgs> | null
    where?: profesorWhereInput
  }

  /**
   * salon_apartado.salon
   */
  export type salon_apartado$salonArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon
     */
    select?: salonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon
     */
    omit?: salonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salonInclude<ExtArgs> | null
    where?: salonWhereInput
  }

  /**
   * salon_apartado without action
   */
  export type salon_apartadoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salon_apartado
     */
    select?: salon_apartadoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salon_apartado
     */
    omit?: salon_apartadoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: salon_apartadoInclude<ExtArgs> | null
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


  export const Clase_programadaScalarFieldEnum: {
    id: 'id',
    dia_semana: 'dia_semana',
    horario_id: 'horario_id',
    salon_id: 'salon_id',
    materia_id: 'materia_id',
    profesor_id: 'profesor_id'
  };

  export type Clase_programadaScalarFieldEnum = (typeof Clase_programadaScalarFieldEnum)[keyof typeof Clase_programadaScalarFieldEnum]


  export const Clase_registroScalarFieldEnum: {
    id: 'id',
    fecha: 'fecha',
    clase_programada_id: 'clase_programada_id',
    salon_apartado_id: 'salon_apartado_id',
    hora_llegada: 'hora_llegada',
    hora_salida: 'hora_salida',
    actividad: 'actividad',
    asistencia: 'asistencia'
  };

  export type Clase_registroScalarFieldEnum = (typeof Clase_registroScalarFieldEnum)[keyof typeof Clase_registroScalarFieldEnum]


  export const HorarioScalarFieldEnum: {
    id: 'id',
    hora_entrada: 'hora_entrada',
    hora_salida: 'hora_salida'
  };

  export type HorarioScalarFieldEnum = (typeof HorarioScalarFieldEnum)[keyof typeof HorarioScalarFieldEnum]


  export const MateriaScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    alumnos_inscritos: 'alumnos_inscritos',
    modalidad: 'modalidad'
  };

  export type MateriaScalarFieldEnum = (typeof MateriaScalarFieldEnum)[keyof typeof MateriaScalarFieldEnum]


  export const ProfesorScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    paterno: 'paterno',
    materno: 'materno'
  };

  export type ProfesorScalarFieldEnum = (typeof ProfesorScalarFieldEnum)[keyof typeof ProfesorScalarFieldEnum]


  export const SalonScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre'
  };

  export type SalonScalarFieldEnum = (typeof SalonScalarFieldEnum)[keyof typeof SalonScalarFieldEnum]


  export const Salon_apartadoScalarFieldEnum: {
    id: 'id',
    fecha: 'fecha',
    horario_id: 'horario_id',
    salon_id: 'salon_id',
    profesor_id: 'profesor_id',
    materia_id: 'materia_id',
    alumno: 'alumno'
  };

  export type Salon_apartadoScalarFieldEnum = (typeof Salon_apartadoScalarFieldEnum)[keyof typeof Salon_apartadoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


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


  export type clase_programadaWhereInput = {
    AND?: clase_programadaWhereInput | clase_programadaWhereInput[]
    OR?: clase_programadaWhereInput[]
    NOT?: clase_programadaWhereInput | clase_programadaWhereInput[]
    id?: IntFilter<"clase_programada"> | number
    dia_semana?: IntFilter<"clase_programada"> | number
    horario_id?: IntNullableFilter<"clase_programada"> | number | null
    salon_id?: IntNullableFilter<"clase_programada"> | number | null
    materia_id?: IntNullableFilter<"clase_programada"> | number | null
    profesor_id?: IntNullableFilter<"clase_programada"> | number | null
    horario?: XOR<HorarioNullableScalarRelationFilter, horarioWhereInput> | null
    materia?: XOR<MateriaNullableScalarRelationFilter, materiaWhereInput> | null
    profesor?: XOR<ProfesorNullableScalarRelationFilter, profesorWhereInput> | null
    salon?: XOR<SalonNullableScalarRelationFilter, salonWhereInput> | null
    clase_registro?: Clase_registroListRelationFilter
  }

  export type clase_programadaOrderByWithRelationInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrderInput | SortOrder
    salon_id?: SortOrderInput | SortOrder
    materia_id?: SortOrderInput | SortOrder
    profesor_id?: SortOrderInput | SortOrder
    horario?: horarioOrderByWithRelationInput
    materia?: materiaOrderByWithRelationInput
    profesor?: profesorOrderByWithRelationInput
    salon?: salonOrderByWithRelationInput
    clase_registro?: clase_registroOrderByRelationAggregateInput
  }

  export type clase_programadaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: clase_programadaWhereInput | clase_programadaWhereInput[]
    OR?: clase_programadaWhereInput[]
    NOT?: clase_programadaWhereInput | clase_programadaWhereInput[]
    dia_semana?: IntFilter<"clase_programada"> | number
    horario_id?: IntNullableFilter<"clase_programada"> | number | null
    salon_id?: IntNullableFilter<"clase_programada"> | number | null
    materia_id?: IntNullableFilter<"clase_programada"> | number | null
    profesor_id?: IntNullableFilter<"clase_programada"> | number | null
    horario?: XOR<HorarioNullableScalarRelationFilter, horarioWhereInput> | null
    materia?: XOR<MateriaNullableScalarRelationFilter, materiaWhereInput> | null
    profesor?: XOR<ProfesorNullableScalarRelationFilter, profesorWhereInput> | null
    salon?: XOR<SalonNullableScalarRelationFilter, salonWhereInput> | null
    clase_registro?: Clase_registroListRelationFilter
  }, "id">

  export type clase_programadaOrderByWithAggregationInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrderInput | SortOrder
    salon_id?: SortOrderInput | SortOrder
    materia_id?: SortOrderInput | SortOrder
    profesor_id?: SortOrderInput | SortOrder
    _count?: clase_programadaCountOrderByAggregateInput
    _avg?: clase_programadaAvgOrderByAggregateInput
    _max?: clase_programadaMaxOrderByAggregateInput
    _min?: clase_programadaMinOrderByAggregateInput
    _sum?: clase_programadaSumOrderByAggregateInput
  }

  export type clase_programadaScalarWhereWithAggregatesInput = {
    AND?: clase_programadaScalarWhereWithAggregatesInput | clase_programadaScalarWhereWithAggregatesInput[]
    OR?: clase_programadaScalarWhereWithAggregatesInput[]
    NOT?: clase_programadaScalarWhereWithAggregatesInput | clase_programadaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"clase_programada"> | number
    dia_semana?: IntWithAggregatesFilter<"clase_programada"> | number
    horario_id?: IntNullableWithAggregatesFilter<"clase_programada"> | number | null
    salon_id?: IntNullableWithAggregatesFilter<"clase_programada"> | number | null
    materia_id?: IntNullableWithAggregatesFilter<"clase_programada"> | number | null
    profesor_id?: IntNullableWithAggregatesFilter<"clase_programada"> | number | null
  }

  export type clase_registroWhereInput = {
    AND?: clase_registroWhereInput | clase_registroWhereInput[]
    OR?: clase_registroWhereInput[]
    NOT?: clase_registroWhereInput | clase_registroWhereInput[]
    id?: IntFilter<"clase_registro"> | number
    fecha?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    clase_programada_id?: IntNullableFilter<"clase_registro"> | number | null
    salon_apartado_id?: IntNullableFilter<"clase_registro"> | number | null
    hora_llegada?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    hora_salida?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    actividad?: StringNullableFilter<"clase_registro"> | string | null
    asistencia?: IntNullableFilter<"clase_registro"> | number | null
    clase_programada?: XOR<Clase_programadaNullableScalarRelationFilter, clase_programadaWhereInput> | null
    salon_apartado?: XOR<Salon_apartadoNullableScalarRelationFilter, salon_apartadoWhereInput> | null
  }

  export type clase_registroOrderByWithRelationInput = {
    id?: SortOrder
    fecha?: SortOrderInput | SortOrder
    clase_programada_id?: SortOrderInput | SortOrder
    salon_apartado_id?: SortOrderInput | SortOrder
    hora_llegada?: SortOrderInput | SortOrder
    hora_salida?: SortOrderInput | SortOrder
    actividad?: SortOrderInput | SortOrder
    asistencia?: SortOrderInput | SortOrder
    clase_programada?: clase_programadaOrderByWithRelationInput
    salon_apartado?: salon_apartadoOrderByWithRelationInput
  }

  export type clase_registroWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: clase_registroWhereInput | clase_registroWhereInput[]
    OR?: clase_registroWhereInput[]
    NOT?: clase_registroWhereInput | clase_registroWhereInput[]
    fecha?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    clase_programada_id?: IntNullableFilter<"clase_registro"> | number | null
    salon_apartado_id?: IntNullableFilter<"clase_registro"> | number | null
    hora_llegada?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    hora_salida?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    actividad?: StringNullableFilter<"clase_registro"> | string | null
    asistencia?: IntNullableFilter<"clase_registro"> | number | null
    clase_programada?: XOR<Clase_programadaNullableScalarRelationFilter, clase_programadaWhereInput> | null
    salon_apartado?: XOR<Salon_apartadoNullableScalarRelationFilter, salon_apartadoWhereInput> | null
  }, "id">

  export type clase_registroOrderByWithAggregationInput = {
    id?: SortOrder
    fecha?: SortOrderInput | SortOrder
    clase_programada_id?: SortOrderInput | SortOrder
    salon_apartado_id?: SortOrderInput | SortOrder
    hora_llegada?: SortOrderInput | SortOrder
    hora_salida?: SortOrderInput | SortOrder
    actividad?: SortOrderInput | SortOrder
    asistencia?: SortOrderInput | SortOrder
    _count?: clase_registroCountOrderByAggregateInput
    _avg?: clase_registroAvgOrderByAggregateInput
    _max?: clase_registroMaxOrderByAggregateInput
    _min?: clase_registroMinOrderByAggregateInput
    _sum?: clase_registroSumOrderByAggregateInput
  }

  export type clase_registroScalarWhereWithAggregatesInput = {
    AND?: clase_registroScalarWhereWithAggregatesInput | clase_registroScalarWhereWithAggregatesInput[]
    OR?: clase_registroScalarWhereWithAggregatesInput[]
    NOT?: clase_registroScalarWhereWithAggregatesInput | clase_registroScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"clase_registro"> | number
    fecha?: DateTimeNullableWithAggregatesFilter<"clase_registro"> | Date | string | null
    clase_programada_id?: IntNullableWithAggregatesFilter<"clase_registro"> | number | null
    salon_apartado_id?: IntNullableWithAggregatesFilter<"clase_registro"> | number | null
    hora_llegada?: DateTimeNullableWithAggregatesFilter<"clase_registro"> | Date | string | null
    hora_salida?: DateTimeNullableWithAggregatesFilter<"clase_registro"> | Date | string | null
    actividad?: StringNullableWithAggregatesFilter<"clase_registro"> | string | null
    asistencia?: IntNullableWithAggregatesFilter<"clase_registro"> | number | null
  }

  export type horarioWhereInput = {
    AND?: horarioWhereInput | horarioWhereInput[]
    OR?: horarioWhereInput[]
    NOT?: horarioWhereInput | horarioWhereInput[]
    id?: IntFilter<"horario"> | number
    hora_entrada?: DateTimeFilter<"horario"> | Date | string
    hora_salida?: DateTimeFilter<"horario"> | Date | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }

  export type horarioOrderByWithRelationInput = {
    id?: SortOrder
    hora_entrada?: SortOrder
    hora_salida?: SortOrder
    clase_programada?: clase_programadaOrderByRelationAggregateInput
    salon_apartado?: salon_apartadoOrderByRelationAggregateInput
  }

  export type horarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: horarioWhereInput | horarioWhereInput[]
    OR?: horarioWhereInput[]
    NOT?: horarioWhereInput | horarioWhereInput[]
    hora_entrada?: DateTimeFilter<"horario"> | Date | string
    hora_salida?: DateTimeFilter<"horario"> | Date | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }, "id">

  export type horarioOrderByWithAggregationInput = {
    id?: SortOrder
    hora_entrada?: SortOrder
    hora_salida?: SortOrder
    _count?: horarioCountOrderByAggregateInput
    _avg?: horarioAvgOrderByAggregateInput
    _max?: horarioMaxOrderByAggregateInput
    _min?: horarioMinOrderByAggregateInput
    _sum?: horarioSumOrderByAggregateInput
  }

  export type horarioScalarWhereWithAggregatesInput = {
    AND?: horarioScalarWhereWithAggregatesInput | horarioScalarWhereWithAggregatesInput[]
    OR?: horarioScalarWhereWithAggregatesInput[]
    NOT?: horarioScalarWhereWithAggregatesInput | horarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"horario"> | number
    hora_entrada?: DateTimeWithAggregatesFilter<"horario"> | Date | string
    hora_salida?: DateTimeWithAggregatesFilter<"horario"> | Date | string
  }

  export type materiaWhereInput = {
    AND?: materiaWhereInput | materiaWhereInput[]
    OR?: materiaWhereInput[]
    NOT?: materiaWhereInput | materiaWhereInput[]
    id?: IntFilter<"materia"> | number
    nombre?: StringFilter<"materia"> | string
    alumnos_inscritos?: IntFilter<"materia"> | number
    modalidad?: StringFilter<"materia"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }

  export type materiaOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    alumnos_inscritos?: SortOrder
    modalidad?: SortOrder
    clase_programada?: clase_programadaOrderByRelationAggregateInput
    salon_apartado?: salon_apartadoOrderByRelationAggregateInput
  }

  export type materiaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: materiaWhereInput | materiaWhereInput[]
    OR?: materiaWhereInput[]
    NOT?: materiaWhereInput | materiaWhereInput[]
    nombre?: StringFilter<"materia"> | string
    alumnos_inscritos?: IntFilter<"materia"> | number
    modalidad?: StringFilter<"materia"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }, "id">

  export type materiaOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    alumnos_inscritos?: SortOrder
    modalidad?: SortOrder
    _count?: materiaCountOrderByAggregateInput
    _avg?: materiaAvgOrderByAggregateInput
    _max?: materiaMaxOrderByAggregateInput
    _min?: materiaMinOrderByAggregateInput
    _sum?: materiaSumOrderByAggregateInput
  }

  export type materiaScalarWhereWithAggregatesInput = {
    AND?: materiaScalarWhereWithAggregatesInput | materiaScalarWhereWithAggregatesInput[]
    OR?: materiaScalarWhereWithAggregatesInput[]
    NOT?: materiaScalarWhereWithAggregatesInput | materiaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"materia"> | number
    nombre?: StringWithAggregatesFilter<"materia"> | string
    alumnos_inscritos?: IntWithAggregatesFilter<"materia"> | number
    modalidad?: StringWithAggregatesFilter<"materia"> | string
  }

  export type profesorWhereInput = {
    AND?: profesorWhereInput | profesorWhereInput[]
    OR?: profesorWhereInput[]
    NOT?: profesorWhereInput | profesorWhereInput[]
    id?: IntFilter<"profesor"> | number
    nombre?: StringFilter<"profesor"> | string
    paterno?: StringFilter<"profesor"> | string
    materno?: StringFilter<"profesor"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }

  export type profesorOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    paterno?: SortOrder
    materno?: SortOrder
    clase_programada?: clase_programadaOrderByRelationAggregateInput
    salon_apartado?: salon_apartadoOrderByRelationAggregateInput
  }

  export type profesorWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: profesorWhereInput | profesorWhereInput[]
    OR?: profesorWhereInput[]
    NOT?: profesorWhereInput | profesorWhereInput[]
    nombre?: StringFilter<"profesor"> | string
    paterno?: StringFilter<"profesor"> | string
    materno?: StringFilter<"profesor"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }, "id">

  export type profesorOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    paterno?: SortOrder
    materno?: SortOrder
    _count?: profesorCountOrderByAggregateInput
    _avg?: profesorAvgOrderByAggregateInput
    _max?: profesorMaxOrderByAggregateInput
    _min?: profesorMinOrderByAggregateInput
    _sum?: profesorSumOrderByAggregateInput
  }

  export type profesorScalarWhereWithAggregatesInput = {
    AND?: profesorScalarWhereWithAggregatesInput | profesorScalarWhereWithAggregatesInput[]
    OR?: profesorScalarWhereWithAggregatesInput[]
    NOT?: profesorScalarWhereWithAggregatesInput | profesorScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"profesor"> | number
    nombre?: StringWithAggregatesFilter<"profesor"> | string
    paterno?: StringWithAggregatesFilter<"profesor"> | string
    materno?: StringWithAggregatesFilter<"profesor"> | string
  }

  export type salonWhereInput = {
    AND?: salonWhereInput | salonWhereInput[]
    OR?: salonWhereInput[]
    NOT?: salonWhereInput | salonWhereInput[]
    id?: IntFilter<"salon"> | number
    nombre?: StringFilter<"salon"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }

  export type salonOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    clase_programada?: clase_programadaOrderByRelationAggregateInput
    salon_apartado?: salon_apartadoOrderByRelationAggregateInput
  }

  export type salonWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: salonWhereInput | salonWhereInput[]
    OR?: salonWhereInput[]
    NOT?: salonWhereInput | salonWhereInput[]
    nombre?: StringFilter<"salon"> | string
    clase_programada?: Clase_programadaListRelationFilter
    salon_apartado?: Salon_apartadoListRelationFilter
  }, "id">

  export type salonOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    _count?: salonCountOrderByAggregateInput
    _avg?: salonAvgOrderByAggregateInput
    _max?: salonMaxOrderByAggregateInput
    _min?: salonMinOrderByAggregateInput
    _sum?: salonSumOrderByAggregateInput
  }

  export type salonScalarWhereWithAggregatesInput = {
    AND?: salonScalarWhereWithAggregatesInput | salonScalarWhereWithAggregatesInput[]
    OR?: salonScalarWhereWithAggregatesInput[]
    NOT?: salonScalarWhereWithAggregatesInput | salonScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"salon"> | number
    nombre?: StringWithAggregatesFilter<"salon"> | string
  }

  export type salon_apartadoWhereInput = {
    AND?: salon_apartadoWhereInput | salon_apartadoWhereInput[]
    OR?: salon_apartadoWhereInput[]
    NOT?: salon_apartadoWhereInput | salon_apartadoWhereInput[]
    id?: IntFilter<"salon_apartado"> | number
    fecha?: DateTimeFilter<"salon_apartado"> | Date | string
    horario_id?: IntNullableFilter<"salon_apartado"> | number | null
    salon_id?: IntNullableFilter<"salon_apartado"> | number | null
    profesor_id?: IntNullableFilter<"salon_apartado"> | number | null
    materia_id?: IntNullableFilter<"salon_apartado"> | number | null
    alumno?: IntFilter<"salon_apartado"> | number
    clase_registro?: Clase_registroListRelationFilter
    horario?: XOR<HorarioNullableScalarRelationFilter, horarioWhereInput> | null
    materia?: XOR<MateriaNullableScalarRelationFilter, materiaWhereInput> | null
    profesor?: XOR<ProfesorNullableScalarRelationFilter, profesorWhereInput> | null
    salon?: XOR<SalonNullableScalarRelationFilter, salonWhereInput> | null
  }

  export type salon_apartadoOrderByWithRelationInput = {
    id?: SortOrder
    fecha?: SortOrder
    horario_id?: SortOrderInput | SortOrder
    salon_id?: SortOrderInput | SortOrder
    profesor_id?: SortOrderInput | SortOrder
    materia_id?: SortOrderInput | SortOrder
    alumno?: SortOrder
    clase_registro?: clase_registroOrderByRelationAggregateInput
    horario?: horarioOrderByWithRelationInput
    materia?: materiaOrderByWithRelationInput
    profesor?: profesorOrderByWithRelationInput
    salon?: salonOrderByWithRelationInput
  }

  export type salon_apartadoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: salon_apartadoWhereInput | salon_apartadoWhereInput[]
    OR?: salon_apartadoWhereInput[]
    NOT?: salon_apartadoWhereInput | salon_apartadoWhereInput[]
    fecha?: DateTimeFilter<"salon_apartado"> | Date | string
    horario_id?: IntNullableFilter<"salon_apartado"> | number | null
    salon_id?: IntNullableFilter<"salon_apartado"> | number | null
    profesor_id?: IntNullableFilter<"salon_apartado"> | number | null
    materia_id?: IntNullableFilter<"salon_apartado"> | number | null
    alumno?: IntFilter<"salon_apartado"> | number
    clase_registro?: Clase_registroListRelationFilter
    horario?: XOR<HorarioNullableScalarRelationFilter, horarioWhereInput> | null
    materia?: XOR<MateriaNullableScalarRelationFilter, materiaWhereInput> | null
    profesor?: XOR<ProfesorNullableScalarRelationFilter, profesorWhereInput> | null
    salon?: XOR<SalonNullableScalarRelationFilter, salonWhereInput> | null
  }, "id">

  export type salon_apartadoOrderByWithAggregationInput = {
    id?: SortOrder
    fecha?: SortOrder
    horario_id?: SortOrderInput | SortOrder
    salon_id?: SortOrderInput | SortOrder
    profesor_id?: SortOrderInput | SortOrder
    materia_id?: SortOrderInput | SortOrder
    alumno?: SortOrder
    _count?: salon_apartadoCountOrderByAggregateInput
    _avg?: salon_apartadoAvgOrderByAggregateInput
    _max?: salon_apartadoMaxOrderByAggregateInput
    _min?: salon_apartadoMinOrderByAggregateInput
    _sum?: salon_apartadoSumOrderByAggregateInput
  }

  export type salon_apartadoScalarWhereWithAggregatesInput = {
    AND?: salon_apartadoScalarWhereWithAggregatesInput | salon_apartadoScalarWhereWithAggregatesInput[]
    OR?: salon_apartadoScalarWhereWithAggregatesInput[]
    NOT?: salon_apartadoScalarWhereWithAggregatesInput | salon_apartadoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"salon_apartado"> | number
    fecha?: DateTimeWithAggregatesFilter<"salon_apartado"> | Date | string
    horario_id?: IntNullableWithAggregatesFilter<"salon_apartado"> | number | null
    salon_id?: IntNullableWithAggregatesFilter<"salon_apartado"> | number | null
    profesor_id?: IntNullableWithAggregatesFilter<"salon_apartado"> | number | null
    materia_id?: IntNullableWithAggregatesFilter<"salon_apartado"> | number | null
    alumno?: IntWithAggregatesFilter<"salon_apartado"> | number
  }

  export type clase_programadaCreateInput = {
    dia_semana: number
    horario?: horarioCreateNestedOneWithoutClase_programadaInput
    materia?: materiaCreateNestedOneWithoutClase_programadaInput
    profesor?: profesorCreateNestedOneWithoutClase_programadaInput
    salon?: salonCreateNestedOneWithoutClase_programadaInput
    clase_registro?: clase_registroCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUpdateInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutClase_programadaNestedInput
    materia?: materiaUpdateOneWithoutClase_programadaNestedInput
    profesor?: profesorUpdateOneWithoutClase_programadaNestedInput
    salon?: salonUpdateOneWithoutClase_programadaNestedInput
    clase_registro?: clase_registroUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    clase_registro?: clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaCreateManyInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
  }

  export type clase_programadaUpdateManyMutationInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
  }

  export type clase_programadaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_registroCreateInput = {
    fecha?: Date | string | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
    clase_programada?: clase_programadaCreateNestedOneWithoutClase_registroInput
    salon_apartado?: salon_apartadoCreateNestedOneWithoutClase_registroInput
  }

  export type clase_registroUncheckedCreateInput = {
    id?: number
    fecha?: Date | string | null
    clase_programada_id?: number | null
    salon_apartado_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroUpdateInput = {
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
    clase_programada?: clase_programadaUpdateOneWithoutClase_registroNestedInput
    salon_apartado?: salon_apartadoUpdateOneWithoutClase_registroNestedInput
  }

  export type clase_registroUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clase_programada_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_apartado_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_registroCreateManyInput = {
    id?: number
    fecha?: Date | string | null
    clase_programada_id?: number | null
    salon_apartado_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroUpdateManyMutationInput = {
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_registroUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clase_programada_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_apartado_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type horarioCreateInput = {
    hora_entrada: Date | string
    hora_salida: Date | string
    clase_programada?: clase_programadaCreateNestedManyWithoutHorarioInput
    salon_apartado?: salon_apartadoCreateNestedManyWithoutHorarioInput
  }

  export type horarioUncheckedCreateInput = {
    id?: number
    hora_entrada: Date | string
    hora_salida: Date | string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutHorarioInput
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutHorarioInput
  }

  export type horarioUpdateInput = {
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    clase_programada?: clase_programadaUpdateManyWithoutHorarioNestedInput
    salon_apartado?: salon_apartadoUpdateManyWithoutHorarioNestedInput
  }

  export type horarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutHorarioNestedInput
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutHorarioNestedInput
  }

  export type horarioCreateManyInput = {
    id?: number
    hora_entrada: Date | string
    hora_salida: Date | string
  }

  export type horarioUpdateManyMutationInput = {
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type horarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type materiaCreateInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    clase_programada?: clase_programadaCreateNestedManyWithoutMateriaInput
    salon_apartado?: salon_apartadoCreateNestedManyWithoutMateriaInput
  }

  export type materiaUncheckedCreateInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutMateriaInput
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type materiaUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutMateriaNestedInput
    salon_apartado?: salon_apartadoUpdateManyWithoutMateriaNestedInput
  }

  export type materiaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutMateriaNestedInput
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type materiaCreateManyInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
  }

  export type materiaUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
  }

  export type materiaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
  }

  export type profesorCreateInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    clase_programada?: clase_programadaCreateNestedManyWithoutProfesorInput
    salon_apartado?: salon_apartadoCreateNestedManyWithoutProfesorInput
  }

  export type profesorUncheckedCreateInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutProfesorInput
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutProfesorInput
  }

  export type profesorUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutProfesorNestedInput
    salon_apartado?: salon_apartadoUpdateManyWithoutProfesorNestedInput
  }

  export type profesorUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutProfesorNestedInput
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutProfesorNestedInput
  }

  export type profesorCreateManyInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
  }

  export type profesorUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
  }

  export type profesorUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
  }

  export type salonCreateInput = {
    nombre: string
    clase_programada?: clase_programadaCreateNestedManyWithoutSalonInput
    salon_apartado?: salon_apartadoCreateNestedManyWithoutSalonInput
  }

  export type salonUncheckedCreateInput = {
    id?: number
    nombre: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutSalonInput
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutSalonInput
  }

  export type salonUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutSalonNestedInput
    salon_apartado?: salon_apartadoUpdateManyWithoutSalonNestedInput
  }

  export type salonUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutSalonNestedInput
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutSalonNestedInput
  }

  export type salonCreateManyInput = {
    id?: number
    nombre: string
  }

  export type salonUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type salonUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type salon_apartadoCreateInput = {
    fecha: Date | string
    alumno: number
    clase_registro?: clase_registroCreateNestedManyWithoutSalon_apartadoInput
    horario?: horarioCreateNestedOneWithoutSalon_apartadoInput
    materia?: materiaCreateNestedOneWithoutSalon_apartadoInput
    profesor?: profesorCreateNestedOneWithoutSalon_apartadoInput
    salon?: salonCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput
  }

  export type salon_apartadoUpdateInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUpdateManyWithoutSalon_apartadoNestedInput
    horario?: horarioUpdateOneWithoutSalon_apartadoNestedInput
    materia?: materiaUpdateOneWithoutSalon_apartadoNestedInput
    profesor?: profesorUpdateOneWithoutSalon_apartadoNestedInput
    salon?: salonUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoCreateManyInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
  }

  export type salon_apartadoUpdateManyMutationInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type salon_apartadoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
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

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type HorarioNullableScalarRelationFilter = {
    is?: horarioWhereInput | null
    isNot?: horarioWhereInput | null
  }

  export type MateriaNullableScalarRelationFilter = {
    is?: materiaWhereInput | null
    isNot?: materiaWhereInput | null
  }

  export type ProfesorNullableScalarRelationFilter = {
    is?: profesorWhereInput | null
    isNot?: profesorWhereInput | null
  }

  export type SalonNullableScalarRelationFilter = {
    is?: salonWhereInput | null
    isNot?: salonWhereInput | null
  }

  export type Clase_registroListRelationFilter = {
    every?: clase_registroWhereInput
    some?: clase_registroWhereInput
    none?: clase_registroWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type clase_registroOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type clase_programadaCountOrderByAggregateInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    materia_id?: SortOrder
    profesor_id?: SortOrder
  }

  export type clase_programadaAvgOrderByAggregateInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    materia_id?: SortOrder
    profesor_id?: SortOrder
  }

  export type clase_programadaMaxOrderByAggregateInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    materia_id?: SortOrder
    profesor_id?: SortOrder
  }

  export type clase_programadaMinOrderByAggregateInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    materia_id?: SortOrder
    profesor_id?: SortOrder
  }

  export type clase_programadaSumOrderByAggregateInput = {
    id?: SortOrder
    dia_semana?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    materia_id?: SortOrder
    profesor_id?: SortOrder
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

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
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

  export type Clase_programadaNullableScalarRelationFilter = {
    is?: clase_programadaWhereInput | null
    isNot?: clase_programadaWhereInput | null
  }

  export type Salon_apartadoNullableScalarRelationFilter = {
    is?: salon_apartadoWhereInput | null
    isNot?: salon_apartadoWhereInput | null
  }

  export type clase_registroCountOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    clase_programada_id?: SortOrder
    salon_apartado_id?: SortOrder
    hora_llegada?: SortOrder
    hora_salida?: SortOrder
    actividad?: SortOrder
    asistencia?: SortOrder
  }

  export type clase_registroAvgOrderByAggregateInput = {
    id?: SortOrder
    clase_programada_id?: SortOrder
    salon_apartado_id?: SortOrder
    asistencia?: SortOrder
  }

  export type clase_registroMaxOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    clase_programada_id?: SortOrder
    salon_apartado_id?: SortOrder
    hora_llegada?: SortOrder
    hora_salida?: SortOrder
    actividad?: SortOrder
    asistencia?: SortOrder
  }

  export type clase_registroMinOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    clase_programada_id?: SortOrder
    salon_apartado_id?: SortOrder
    hora_llegada?: SortOrder
    hora_salida?: SortOrder
    actividad?: SortOrder
    asistencia?: SortOrder
  }

  export type clase_registroSumOrderByAggregateInput = {
    id?: SortOrder
    clase_programada_id?: SortOrder
    salon_apartado_id?: SortOrder
    asistencia?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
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

  export type Clase_programadaListRelationFilter = {
    every?: clase_programadaWhereInput
    some?: clase_programadaWhereInput
    none?: clase_programadaWhereInput
  }

  export type Salon_apartadoListRelationFilter = {
    every?: salon_apartadoWhereInput
    some?: salon_apartadoWhereInput
    none?: salon_apartadoWhereInput
  }

  export type clase_programadaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type salon_apartadoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type horarioCountOrderByAggregateInput = {
    id?: SortOrder
    hora_entrada?: SortOrder
    hora_salida?: SortOrder
  }

  export type horarioAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type horarioMaxOrderByAggregateInput = {
    id?: SortOrder
    hora_entrada?: SortOrder
    hora_salida?: SortOrder
  }

  export type horarioMinOrderByAggregateInput = {
    id?: SortOrder
    hora_entrada?: SortOrder
    hora_salida?: SortOrder
  }

  export type horarioSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type materiaCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    alumnos_inscritos?: SortOrder
    modalidad?: SortOrder
  }

  export type materiaAvgOrderByAggregateInput = {
    id?: SortOrder
    alumnos_inscritos?: SortOrder
  }

  export type materiaMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    alumnos_inscritos?: SortOrder
    modalidad?: SortOrder
  }

  export type materiaMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    alumnos_inscritos?: SortOrder
    modalidad?: SortOrder
  }

  export type materiaSumOrderByAggregateInput = {
    id?: SortOrder
    alumnos_inscritos?: SortOrder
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

  export type profesorCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    paterno?: SortOrder
    materno?: SortOrder
  }

  export type profesorAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type profesorMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    paterno?: SortOrder
    materno?: SortOrder
  }

  export type profesorMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    paterno?: SortOrder
    materno?: SortOrder
  }

  export type profesorSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type salonCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type salonAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type salonMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type salonMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
  }

  export type salonSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type salon_apartadoCountOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    profesor_id?: SortOrder
    materia_id?: SortOrder
    alumno?: SortOrder
  }

  export type salon_apartadoAvgOrderByAggregateInput = {
    id?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    profesor_id?: SortOrder
    materia_id?: SortOrder
    alumno?: SortOrder
  }

  export type salon_apartadoMaxOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    profesor_id?: SortOrder
    materia_id?: SortOrder
    alumno?: SortOrder
  }

  export type salon_apartadoMinOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    profesor_id?: SortOrder
    materia_id?: SortOrder
    alumno?: SortOrder
  }

  export type salon_apartadoSumOrderByAggregateInput = {
    id?: SortOrder
    horario_id?: SortOrder
    salon_id?: SortOrder
    profesor_id?: SortOrder
    materia_id?: SortOrder
    alumno?: SortOrder
  }

  export type horarioCreateNestedOneWithoutClase_programadaInput = {
    create?: XOR<horarioCreateWithoutClase_programadaInput, horarioUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: horarioCreateOrConnectWithoutClase_programadaInput
    connect?: horarioWhereUniqueInput
  }

  export type materiaCreateNestedOneWithoutClase_programadaInput = {
    create?: XOR<materiaCreateWithoutClase_programadaInput, materiaUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: materiaCreateOrConnectWithoutClase_programadaInput
    connect?: materiaWhereUniqueInput
  }

  export type profesorCreateNestedOneWithoutClase_programadaInput = {
    create?: XOR<profesorCreateWithoutClase_programadaInput, profesorUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: profesorCreateOrConnectWithoutClase_programadaInput
    connect?: profesorWhereUniqueInput
  }

  export type salonCreateNestedOneWithoutClase_programadaInput = {
    create?: XOR<salonCreateWithoutClase_programadaInput, salonUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: salonCreateOrConnectWithoutClase_programadaInput
    connect?: salonWhereUniqueInput
  }

  export type clase_registroCreateNestedManyWithoutClase_programadaInput = {
    create?: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput> | clase_registroCreateWithoutClase_programadaInput[] | clase_registroUncheckedCreateWithoutClase_programadaInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutClase_programadaInput | clase_registroCreateOrConnectWithoutClase_programadaInput[]
    createMany?: clase_registroCreateManyClase_programadaInputEnvelope
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
  }

  export type clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput = {
    create?: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput> | clase_registroCreateWithoutClase_programadaInput[] | clase_registroUncheckedCreateWithoutClase_programadaInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutClase_programadaInput | clase_registroCreateOrConnectWithoutClase_programadaInput[]
    createMany?: clase_registroCreateManyClase_programadaInputEnvelope
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type horarioUpdateOneWithoutClase_programadaNestedInput = {
    create?: XOR<horarioCreateWithoutClase_programadaInput, horarioUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: horarioCreateOrConnectWithoutClase_programadaInput
    upsert?: horarioUpsertWithoutClase_programadaInput
    disconnect?: horarioWhereInput | boolean
    delete?: horarioWhereInput | boolean
    connect?: horarioWhereUniqueInput
    update?: XOR<XOR<horarioUpdateToOneWithWhereWithoutClase_programadaInput, horarioUpdateWithoutClase_programadaInput>, horarioUncheckedUpdateWithoutClase_programadaInput>
  }

  export type materiaUpdateOneWithoutClase_programadaNestedInput = {
    create?: XOR<materiaCreateWithoutClase_programadaInput, materiaUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: materiaCreateOrConnectWithoutClase_programadaInput
    upsert?: materiaUpsertWithoutClase_programadaInput
    disconnect?: materiaWhereInput | boolean
    delete?: materiaWhereInput | boolean
    connect?: materiaWhereUniqueInput
    update?: XOR<XOR<materiaUpdateToOneWithWhereWithoutClase_programadaInput, materiaUpdateWithoutClase_programadaInput>, materiaUncheckedUpdateWithoutClase_programadaInput>
  }

  export type profesorUpdateOneWithoutClase_programadaNestedInput = {
    create?: XOR<profesorCreateWithoutClase_programadaInput, profesorUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: profesorCreateOrConnectWithoutClase_programadaInput
    upsert?: profesorUpsertWithoutClase_programadaInput
    disconnect?: profesorWhereInput | boolean
    delete?: profesorWhereInput | boolean
    connect?: profesorWhereUniqueInput
    update?: XOR<XOR<profesorUpdateToOneWithWhereWithoutClase_programadaInput, profesorUpdateWithoutClase_programadaInput>, profesorUncheckedUpdateWithoutClase_programadaInput>
  }

  export type salonUpdateOneWithoutClase_programadaNestedInput = {
    create?: XOR<salonCreateWithoutClase_programadaInput, salonUncheckedCreateWithoutClase_programadaInput>
    connectOrCreate?: salonCreateOrConnectWithoutClase_programadaInput
    upsert?: salonUpsertWithoutClase_programadaInput
    disconnect?: salonWhereInput | boolean
    delete?: salonWhereInput | boolean
    connect?: salonWhereUniqueInput
    update?: XOR<XOR<salonUpdateToOneWithWhereWithoutClase_programadaInput, salonUpdateWithoutClase_programadaInput>, salonUncheckedUpdateWithoutClase_programadaInput>
  }

  export type clase_registroUpdateManyWithoutClase_programadaNestedInput = {
    create?: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput> | clase_registroCreateWithoutClase_programadaInput[] | clase_registroUncheckedCreateWithoutClase_programadaInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutClase_programadaInput | clase_registroCreateOrConnectWithoutClase_programadaInput[]
    upsert?: clase_registroUpsertWithWhereUniqueWithoutClase_programadaInput | clase_registroUpsertWithWhereUniqueWithoutClase_programadaInput[]
    createMany?: clase_registroCreateManyClase_programadaInputEnvelope
    set?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    disconnect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    delete?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    update?: clase_registroUpdateWithWhereUniqueWithoutClase_programadaInput | clase_registroUpdateWithWhereUniqueWithoutClase_programadaInput[]
    updateMany?: clase_registroUpdateManyWithWhereWithoutClase_programadaInput | clase_registroUpdateManyWithWhereWithoutClase_programadaInput[]
    deleteMany?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput = {
    create?: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput> | clase_registroCreateWithoutClase_programadaInput[] | clase_registroUncheckedCreateWithoutClase_programadaInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutClase_programadaInput | clase_registroCreateOrConnectWithoutClase_programadaInput[]
    upsert?: clase_registroUpsertWithWhereUniqueWithoutClase_programadaInput | clase_registroUpsertWithWhereUniqueWithoutClase_programadaInput[]
    createMany?: clase_registroCreateManyClase_programadaInputEnvelope
    set?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    disconnect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    delete?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    update?: clase_registroUpdateWithWhereUniqueWithoutClase_programadaInput | clase_registroUpdateWithWhereUniqueWithoutClase_programadaInput[]
    updateMany?: clase_registroUpdateManyWithWhereWithoutClase_programadaInput | clase_registroUpdateManyWithWhereWithoutClase_programadaInput[]
    deleteMany?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
  }

  export type clase_programadaCreateNestedOneWithoutClase_registroInput = {
    create?: XOR<clase_programadaCreateWithoutClase_registroInput, clase_programadaUncheckedCreateWithoutClase_registroInput>
    connectOrCreate?: clase_programadaCreateOrConnectWithoutClase_registroInput
    connect?: clase_programadaWhereUniqueInput
  }

  export type salon_apartadoCreateNestedOneWithoutClase_registroInput = {
    create?: XOR<salon_apartadoCreateWithoutClase_registroInput, salon_apartadoUncheckedCreateWithoutClase_registroInput>
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutClase_registroInput
    connect?: salon_apartadoWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type clase_programadaUpdateOneWithoutClase_registroNestedInput = {
    create?: XOR<clase_programadaCreateWithoutClase_registroInput, clase_programadaUncheckedCreateWithoutClase_registroInput>
    connectOrCreate?: clase_programadaCreateOrConnectWithoutClase_registroInput
    upsert?: clase_programadaUpsertWithoutClase_registroInput
    disconnect?: clase_programadaWhereInput | boolean
    delete?: clase_programadaWhereInput | boolean
    connect?: clase_programadaWhereUniqueInput
    update?: XOR<XOR<clase_programadaUpdateToOneWithWhereWithoutClase_registroInput, clase_programadaUpdateWithoutClase_registroInput>, clase_programadaUncheckedUpdateWithoutClase_registroInput>
  }

  export type salon_apartadoUpdateOneWithoutClase_registroNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutClase_registroInput, salon_apartadoUncheckedCreateWithoutClase_registroInput>
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutClase_registroInput
    upsert?: salon_apartadoUpsertWithoutClase_registroInput
    disconnect?: salon_apartadoWhereInput | boolean
    delete?: salon_apartadoWhereInput | boolean
    connect?: salon_apartadoWhereUniqueInput
    update?: XOR<XOR<salon_apartadoUpdateToOneWithWhereWithoutClase_registroInput, salon_apartadoUpdateWithoutClase_registroInput>, salon_apartadoUncheckedUpdateWithoutClase_registroInput>
  }

  export type clase_programadaCreateNestedManyWithoutHorarioInput = {
    create?: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput> | clase_programadaCreateWithoutHorarioInput[] | clase_programadaUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutHorarioInput | clase_programadaCreateOrConnectWithoutHorarioInput[]
    createMany?: clase_programadaCreateManyHorarioInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoCreateNestedManyWithoutHorarioInput = {
    create?: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput> | salon_apartadoCreateWithoutHorarioInput[] | salon_apartadoUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutHorarioInput | salon_apartadoCreateOrConnectWithoutHorarioInput[]
    createMany?: salon_apartadoCreateManyHorarioInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUncheckedCreateNestedManyWithoutHorarioInput = {
    create?: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput> | clase_programadaCreateWithoutHorarioInput[] | clase_programadaUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutHorarioInput | clase_programadaCreateOrConnectWithoutHorarioInput[]
    createMany?: clase_programadaCreateManyHorarioInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoUncheckedCreateNestedManyWithoutHorarioInput = {
    create?: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput> | salon_apartadoCreateWithoutHorarioInput[] | salon_apartadoUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutHorarioInput | salon_apartadoCreateOrConnectWithoutHorarioInput[]
    createMany?: salon_apartadoCreateManyHorarioInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type clase_programadaUpdateManyWithoutHorarioNestedInput = {
    create?: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput> | clase_programadaCreateWithoutHorarioInput[] | clase_programadaUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutHorarioInput | clase_programadaCreateOrConnectWithoutHorarioInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutHorarioInput | clase_programadaUpsertWithWhereUniqueWithoutHorarioInput[]
    createMany?: clase_programadaCreateManyHorarioInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutHorarioInput | clase_programadaUpdateWithWhereUniqueWithoutHorarioInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutHorarioInput | clase_programadaUpdateManyWithWhereWithoutHorarioInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUpdateManyWithoutHorarioNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput> | salon_apartadoCreateWithoutHorarioInput[] | salon_apartadoUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutHorarioInput | salon_apartadoCreateOrConnectWithoutHorarioInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutHorarioInput | salon_apartadoUpsertWithWhereUniqueWithoutHorarioInput[]
    createMany?: salon_apartadoCreateManyHorarioInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutHorarioInput | salon_apartadoUpdateWithWhereUniqueWithoutHorarioInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutHorarioInput | salon_apartadoUpdateManyWithWhereWithoutHorarioInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaUncheckedUpdateManyWithoutHorarioNestedInput = {
    create?: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput> | clase_programadaCreateWithoutHorarioInput[] | clase_programadaUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutHorarioInput | clase_programadaCreateOrConnectWithoutHorarioInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutHorarioInput | clase_programadaUpsertWithWhereUniqueWithoutHorarioInput[]
    createMany?: clase_programadaCreateManyHorarioInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutHorarioInput | clase_programadaUpdateWithWhereUniqueWithoutHorarioInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutHorarioInput | clase_programadaUpdateManyWithWhereWithoutHorarioInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUncheckedUpdateManyWithoutHorarioNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput> | salon_apartadoCreateWithoutHorarioInput[] | salon_apartadoUncheckedCreateWithoutHorarioInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutHorarioInput | salon_apartadoCreateOrConnectWithoutHorarioInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutHorarioInput | salon_apartadoUpsertWithWhereUniqueWithoutHorarioInput[]
    createMany?: salon_apartadoCreateManyHorarioInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutHorarioInput | salon_apartadoUpdateWithWhereUniqueWithoutHorarioInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutHorarioInput | salon_apartadoUpdateManyWithWhereWithoutHorarioInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaCreateNestedManyWithoutMateriaInput = {
    create?: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput> | clase_programadaCreateWithoutMateriaInput[] | clase_programadaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutMateriaInput | clase_programadaCreateOrConnectWithoutMateriaInput[]
    createMany?: clase_programadaCreateManyMateriaInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoCreateNestedManyWithoutMateriaInput = {
    create?: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput> | salon_apartadoCreateWithoutMateriaInput[] | salon_apartadoUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutMateriaInput | salon_apartadoCreateOrConnectWithoutMateriaInput[]
    createMany?: salon_apartadoCreateManyMateriaInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUncheckedCreateNestedManyWithoutMateriaInput = {
    create?: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput> | clase_programadaCreateWithoutMateriaInput[] | clase_programadaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutMateriaInput | clase_programadaCreateOrConnectWithoutMateriaInput[]
    createMany?: clase_programadaCreateManyMateriaInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoUncheckedCreateNestedManyWithoutMateriaInput = {
    create?: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput> | salon_apartadoCreateWithoutMateriaInput[] | salon_apartadoUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutMateriaInput | salon_apartadoCreateOrConnectWithoutMateriaInput[]
    createMany?: salon_apartadoCreateManyMateriaInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type clase_programadaUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput> | clase_programadaCreateWithoutMateriaInput[] | clase_programadaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutMateriaInput | clase_programadaCreateOrConnectWithoutMateriaInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutMateriaInput | clase_programadaUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: clase_programadaCreateManyMateriaInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutMateriaInput | clase_programadaUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutMateriaInput | clase_programadaUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput> | salon_apartadoCreateWithoutMateriaInput[] | salon_apartadoUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutMateriaInput | salon_apartadoCreateOrConnectWithoutMateriaInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutMateriaInput | salon_apartadoUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: salon_apartadoCreateManyMateriaInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutMateriaInput | salon_apartadoUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutMateriaInput | salon_apartadoUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaUncheckedUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput> | clase_programadaCreateWithoutMateriaInput[] | clase_programadaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutMateriaInput | clase_programadaCreateOrConnectWithoutMateriaInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutMateriaInput | clase_programadaUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: clase_programadaCreateManyMateriaInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutMateriaInput | clase_programadaUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutMateriaInput | clase_programadaUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUncheckedUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput> | salon_apartadoCreateWithoutMateriaInput[] | salon_apartadoUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutMateriaInput | salon_apartadoCreateOrConnectWithoutMateriaInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutMateriaInput | salon_apartadoUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: salon_apartadoCreateManyMateriaInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutMateriaInput | salon_apartadoUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutMateriaInput | salon_apartadoUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaCreateNestedManyWithoutProfesorInput = {
    create?: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput> | clase_programadaCreateWithoutProfesorInput[] | clase_programadaUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutProfesorInput | clase_programadaCreateOrConnectWithoutProfesorInput[]
    createMany?: clase_programadaCreateManyProfesorInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoCreateNestedManyWithoutProfesorInput = {
    create?: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput> | salon_apartadoCreateWithoutProfesorInput[] | salon_apartadoUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutProfesorInput | salon_apartadoCreateOrConnectWithoutProfesorInput[]
    createMany?: salon_apartadoCreateManyProfesorInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUncheckedCreateNestedManyWithoutProfesorInput = {
    create?: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput> | clase_programadaCreateWithoutProfesorInput[] | clase_programadaUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutProfesorInput | clase_programadaCreateOrConnectWithoutProfesorInput[]
    createMany?: clase_programadaCreateManyProfesorInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoUncheckedCreateNestedManyWithoutProfesorInput = {
    create?: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput> | salon_apartadoCreateWithoutProfesorInput[] | salon_apartadoUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutProfesorInput | salon_apartadoCreateOrConnectWithoutProfesorInput[]
    createMany?: salon_apartadoCreateManyProfesorInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUpdateManyWithoutProfesorNestedInput = {
    create?: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput> | clase_programadaCreateWithoutProfesorInput[] | clase_programadaUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutProfesorInput | clase_programadaCreateOrConnectWithoutProfesorInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutProfesorInput | clase_programadaUpsertWithWhereUniqueWithoutProfesorInput[]
    createMany?: clase_programadaCreateManyProfesorInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutProfesorInput | clase_programadaUpdateWithWhereUniqueWithoutProfesorInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutProfesorInput | clase_programadaUpdateManyWithWhereWithoutProfesorInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUpdateManyWithoutProfesorNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput> | salon_apartadoCreateWithoutProfesorInput[] | salon_apartadoUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutProfesorInput | salon_apartadoCreateOrConnectWithoutProfesorInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutProfesorInput | salon_apartadoUpsertWithWhereUniqueWithoutProfesorInput[]
    createMany?: salon_apartadoCreateManyProfesorInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutProfesorInput | salon_apartadoUpdateWithWhereUniqueWithoutProfesorInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutProfesorInput | salon_apartadoUpdateManyWithWhereWithoutProfesorInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaUncheckedUpdateManyWithoutProfesorNestedInput = {
    create?: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput> | clase_programadaCreateWithoutProfesorInput[] | clase_programadaUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutProfesorInput | clase_programadaCreateOrConnectWithoutProfesorInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutProfesorInput | clase_programadaUpsertWithWhereUniqueWithoutProfesorInput[]
    createMany?: clase_programadaCreateManyProfesorInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutProfesorInput | clase_programadaUpdateWithWhereUniqueWithoutProfesorInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutProfesorInput | clase_programadaUpdateManyWithWhereWithoutProfesorInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUncheckedUpdateManyWithoutProfesorNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput> | salon_apartadoCreateWithoutProfesorInput[] | salon_apartadoUncheckedCreateWithoutProfesorInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutProfesorInput | salon_apartadoCreateOrConnectWithoutProfesorInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutProfesorInput | salon_apartadoUpsertWithWhereUniqueWithoutProfesorInput[]
    createMany?: salon_apartadoCreateManyProfesorInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutProfesorInput | salon_apartadoUpdateWithWhereUniqueWithoutProfesorInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutProfesorInput | salon_apartadoUpdateManyWithWhereWithoutProfesorInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaCreateNestedManyWithoutSalonInput = {
    create?: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput> | clase_programadaCreateWithoutSalonInput[] | clase_programadaUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutSalonInput | clase_programadaCreateOrConnectWithoutSalonInput[]
    createMany?: clase_programadaCreateManySalonInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoCreateNestedManyWithoutSalonInput = {
    create?: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput> | salon_apartadoCreateWithoutSalonInput[] | salon_apartadoUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutSalonInput | salon_apartadoCreateOrConnectWithoutSalonInput[]
    createMany?: salon_apartadoCreateManySalonInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUncheckedCreateNestedManyWithoutSalonInput = {
    create?: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput> | clase_programadaCreateWithoutSalonInput[] | clase_programadaUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutSalonInput | clase_programadaCreateOrConnectWithoutSalonInput[]
    createMany?: clase_programadaCreateManySalonInputEnvelope
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
  }

  export type salon_apartadoUncheckedCreateNestedManyWithoutSalonInput = {
    create?: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput> | salon_apartadoCreateWithoutSalonInput[] | salon_apartadoUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutSalonInput | salon_apartadoCreateOrConnectWithoutSalonInput[]
    createMany?: salon_apartadoCreateManySalonInputEnvelope
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
  }

  export type clase_programadaUpdateManyWithoutSalonNestedInput = {
    create?: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput> | clase_programadaCreateWithoutSalonInput[] | clase_programadaUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutSalonInput | clase_programadaCreateOrConnectWithoutSalonInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutSalonInput | clase_programadaUpsertWithWhereUniqueWithoutSalonInput[]
    createMany?: clase_programadaCreateManySalonInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutSalonInput | clase_programadaUpdateWithWhereUniqueWithoutSalonInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutSalonInput | clase_programadaUpdateManyWithWhereWithoutSalonInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUpdateManyWithoutSalonNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput> | salon_apartadoCreateWithoutSalonInput[] | salon_apartadoUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutSalonInput | salon_apartadoCreateOrConnectWithoutSalonInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutSalonInput | salon_apartadoUpsertWithWhereUniqueWithoutSalonInput[]
    createMany?: salon_apartadoCreateManySalonInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutSalonInput | salon_apartadoUpdateWithWhereUniqueWithoutSalonInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutSalonInput | salon_apartadoUpdateManyWithWhereWithoutSalonInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_programadaUncheckedUpdateManyWithoutSalonNestedInput = {
    create?: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput> | clase_programadaCreateWithoutSalonInput[] | clase_programadaUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: clase_programadaCreateOrConnectWithoutSalonInput | clase_programadaCreateOrConnectWithoutSalonInput[]
    upsert?: clase_programadaUpsertWithWhereUniqueWithoutSalonInput | clase_programadaUpsertWithWhereUniqueWithoutSalonInput[]
    createMany?: clase_programadaCreateManySalonInputEnvelope
    set?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    disconnect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    delete?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    connect?: clase_programadaWhereUniqueInput | clase_programadaWhereUniqueInput[]
    update?: clase_programadaUpdateWithWhereUniqueWithoutSalonInput | clase_programadaUpdateWithWhereUniqueWithoutSalonInput[]
    updateMany?: clase_programadaUpdateManyWithWhereWithoutSalonInput | clase_programadaUpdateManyWithWhereWithoutSalonInput[]
    deleteMany?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
  }

  export type salon_apartadoUncheckedUpdateManyWithoutSalonNestedInput = {
    create?: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput> | salon_apartadoCreateWithoutSalonInput[] | salon_apartadoUncheckedCreateWithoutSalonInput[]
    connectOrCreate?: salon_apartadoCreateOrConnectWithoutSalonInput | salon_apartadoCreateOrConnectWithoutSalonInput[]
    upsert?: salon_apartadoUpsertWithWhereUniqueWithoutSalonInput | salon_apartadoUpsertWithWhereUniqueWithoutSalonInput[]
    createMany?: salon_apartadoCreateManySalonInputEnvelope
    set?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    disconnect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    delete?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    connect?: salon_apartadoWhereUniqueInput | salon_apartadoWhereUniqueInput[]
    update?: salon_apartadoUpdateWithWhereUniqueWithoutSalonInput | salon_apartadoUpdateWithWhereUniqueWithoutSalonInput[]
    updateMany?: salon_apartadoUpdateManyWithWhereWithoutSalonInput | salon_apartadoUpdateManyWithWhereWithoutSalonInput[]
    deleteMany?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
  }

  export type clase_registroCreateNestedManyWithoutSalon_apartadoInput = {
    create?: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput> | clase_registroCreateWithoutSalon_apartadoInput[] | clase_registroUncheckedCreateWithoutSalon_apartadoInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutSalon_apartadoInput | clase_registroCreateOrConnectWithoutSalon_apartadoInput[]
    createMany?: clase_registroCreateManySalon_apartadoInputEnvelope
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
  }

  export type horarioCreateNestedOneWithoutSalon_apartadoInput = {
    create?: XOR<horarioCreateWithoutSalon_apartadoInput, horarioUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: horarioCreateOrConnectWithoutSalon_apartadoInput
    connect?: horarioWhereUniqueInput
  }

  export type materiaCreateNestedOneWithoutSalon_apartadoInput = {
    create?: XOR<materiaCreateWithoutSalon_apartadoInput, materiaUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: materiaCreateOrConnectWithoutSalon_apartadoInput
    connect?: materiaWhereUniqueInput
  }

  export type profesorCreateNestedOneWithoutSalon_apartadoInput = {
    create?: XOR<profesorCreateWithoutSalon_apartadoInput, profesorUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: profesorCreateOrConnectWithoutSalon_apartadoInput
    connect?: profesorWhereUniqueInput
  }

  export type salonCreateNestedOneWithoutSalon_apartadoInput = {
    create?: XOR<salonCreateWithoutSalon_apartadoInput, salonUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: salonCreateOrConnectWithoutSalon_apartadoInput
    connect?: salonWhereUniqueInput
  }

  export type clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput = {
    create?: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput> | clase_registroCreateWithoutSalon_apartadoInput[] | clase_registroUncheckedCreateWithoutSalon_apartadoInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutSalon_apartadoInput | clase_registroCreateOrConnectWithoutSalon_apartadoInput[]
    createMany?: clase_registroCreateManySalon_apartadoInputEnvelope
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
  }

  export type clase_registroUpdateManyWithoutSalon_apartadoNestedInput = {
    create?: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput> | clase_registroCreateWithoutSalon_apartadoInput[] | clase_registroUncheckedCreateWithoutSalon_apartadoInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutSalon_apartadoInput | clase_registroCreateOrConnectWithoutSalon_apartadoInput[]
    upsert?: clase_registroUpsertWithWhereUniqueWithoutSalon_apartadoInput | clase_registroUpsertWithWhereUniqueWithoutSalon_apartadoInput[]
    createMany?: clase_registroCreateManySalon_apartadoInputEnvelope
    set?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    disconnect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    delete?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    update?: clase_registroUpdateWithWhereUniqueWithoutSalon_apartadoInput | clase_registroUpdateWithWhereUniqueWithoutSalon_apartadoInput[]
    updateMany?: clase_registroUpdateManyWithWhereWithoutSalon_apartadoInput | clase_registroUpdateManyWithWhereWithoutSalon_apartadoInput[]
    deleteMany?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
  }

  export type horarioUpdateOneWithoutSalon_apartadoNestedInput = {
    create?: XOR<horarioCreateWithoutSalon_apartadoInput, horarioUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: horarioCreateOrConnectWithoutSalon_apartadoInput
    upsert?: horarioUpsertWithoutSalon_apartadoInput
    disconnect?: horarioWhereInput | boolean
    delete?: horarioWhereInput | boolean
    connect?: horarioWhereUniqueInput
    update?: XOR<XOR<horarioUpdateToOneWithWhereWithoutSalon_apartadoInput, horarioUpdateWithoutSalon_apartadoInput>, horarioUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type materiaUpdateOneWithoutSalon_apartadoNestedInput = {
    create?: XOR<materiaCreateWithoutSalon_apartadoInput, materiaUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: materiaCreateOrConnectWithoutSalon_apartadoInput
    upsert?: materiaUpsertWithoutSalon_apartadoInput
    disconnect?: materiaWhereInput | boolean
    delete?: materiaWhereInput | boolean
    connect?: materiaWhereUniqueInput
    update?: XOR<XOR<materiaUpdateToOneWithWhereWithoutSalon_apartadoInput, materiaUpdateWithoutSalon_apartadoInput>, materiaUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type profesorUpdateOneWithoutSalon_apartadoNestedInput = {
    create?: XOR<profesorCreateWithoutSalon_apartadoInput, profesorUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: profesorCreateOrConnectWithoutSalon_apartadoInput
    upsert?: profesorUpsertWithoutSalon_apartadoInput
    disconnect?: profesorWhereInput | boolean
    delete?: profesorWhereInput | boolean
    connect?: profesorWhereUniqueInput
    update?: XOR<XOR<profesorUpdateToOneWithWhereWithoutSalon_apartadoInput, profesorUpdateWithoutSalon_apartadoInput>, profesorUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type salonUpdateOneWithoutSalon_apartadoNestedInput = {
    create?: XOR<salonCreateWithoutSalon_apartadoInput, salonUncheckedCreateWithoutSalon_apartadoInput>
    connectOrCreate?: salonCreateOrConnectWithoutSalon_apartadoInput
    upsert?: salonUpsertWithoutSalon_apartadoInput
    disconnect?: salonWhereInput | boolean
    delete?: salonWhereInput | boolean
    connect?: salonWhereUniqueInput
    update?: XOR<XOR<salonUpdateToOneWithWhereWithoutSalon_apartadoInput, salonUpdateWithoutSalon_apartadoInput>, salonUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput = {
    create?: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput> | clase_registroCreateWithoutSalon_apartadoInput[] | clase_registroUncheckedCreateWithoutSalon_apartadoInput[]
    connectOrCreate?: clase_registroCreateOrConnectWithoutSalon_apartadoInput | clase_registroCreateOrConnectWithoutSalon_apartadoInput[]
    upsert?: clase_registroUpsertWithWhereUniqueWithoutSalon_apartadoInput | clase_registroUpsertWithWhereUniqueWithoutSalon_apartadoInput[]
    createMany?: clase_registroCreateManySalon_apartadoInputEnvelope
    set?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    disconnect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    delete?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    connect?: clase_registroWhereUniqueInput | clase_registroWhereUniqueInput[]
    update?: clase_registroUpdateWithWhereUniqueWithoutSalon_apartadoInput | clase_registroUpdateWithWhereUniqueWithoutSalon_apartadoInput[]
    updateMany?: clase_registroUpdateManyWithWhereWithoutSalon_apartadoInput | clase_registroUpdateManyWithWhereWithoutSalon_apartadoInput[]
    deleteMany?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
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

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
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

  export type horarioCreateWithoutClase_programadaInput = {
    hora_entrada: Date | string
    hora_salida: Date | string
    salon_apartado?: salon_apartadoCreateNestedManyWithoutHorarioInput
  }

  export type horarioUncheckedCreateWithoutClase_programadaInput = {
    id?: number
    hora_entrada: Date | string
    hora_salida: Date | string
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutHorarioInput
  }

  export type horarioCreateOrConnectWithoutClase_programadaInput = {
    where: horarioWhereUniqueInput
    create: XOR<horarioCreateWithoutClase_programadaInput, horarioUncheckedCreateWithoutClase_programadaInput>
  }

  export type materiaCreateWithoutClase_programadaInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    salon_apartado?: salon_apartadoCreateNestedManyWithoutMateriaInput
  }

  export type materiaUncheckedCreateWithoutClase_programadaInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type materiaCreateOrConnectWithoutClase_programadaInput = {
    where: materiaWhereUniqueInput
    create: XOR<materiaCreateWithoutClase_programadaInput, materiaUncheckedCreateWithoutClase_programadaInput>
  }

  export type profesorCreateWithoutClase_programadaInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    salon_apartado?: salon_apartadoCreateNestedManyWithoutProfesorInput
  }

  export type profesorUncheckedCreateWithoutClase_programadaInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutProfesorInput
  }

  export type profesorCreateOrConnectWithoutClase_programadaInput = {
    where: profesorWhereUniqueInput
    create: XOR<profesorCreateWithoutClase_programadaInput, profesorUncheckedCreateWithoutClase_programadaInput>
  }

  export type salonCreateWithoutClase_programadaInput = {
    nombre: string
    salon_apartado?: salon_apartadoCreateNestedManyWithoutSalonInput
  }

  export type salonUncheckedCreateWithoutClase_programadaInput = {
    id?: number
    nombre: string
    salon_apartado?: salon_apartadoUncheckedCreateNestedManyWithoutSalonInput
  }

  export type salonCreateOrConnectWithoutClase_programadaInput = {
    where: salonWhereUniqueInput
    create: XOR<salonCreateWithoutClase_programadaInput, salonUncheckedCreateWithoutClase_programadaInput>
  }

  export type clase_registroCreateWithoutClase_programadaInput = {
    fecha?: Date | string | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
    salon_apartado?: salon_apartadoCreateNestedOneWithoutClase_registroInput
  }

  export type clase_registroUncheckedCreateWithoutClase_programadaInput = {
    id?: number
    fecha?: Date | string | null
    salon_apartado_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroCreateOrConnectWithoutClase_programadaInput = {
    where: clase_registroWhereUniqueInput
    create: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput>
  }

  export type clase_registroCreateManyClase_programadaInputEnvelope = {
    data: clase_registroCreateManyClase_programadaInput | clase_registroCreateManyClase_programadaInput[]
    skipDuplicates?: boolean
  }

  export type horarioUpsertWithoutClase_programadaInput = {
    update: XOR<horarioUpdateWithoutClase_programadaInput, horarioUncheckedUpdateWithoutClase_programadaInput>
    create: XOR<horarioCreateWithoutClase_programadaInput, horarioUncheckedCreateWithoutClase_programadaInput>
    where?: horarioWhereInput
  }

  export type horarioUpdateToOneWithWhereWithoutClase_programadaInput = {
    where?: horarioWhereInput
    data: XOR<horarioUpdateWithoutClase_programadaInput, horarioUncheckedUpdateWithoutClase_programadaInput>
  }

  export type horarioUpdateWithoutClase_programadaInput = {
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    salon_apartado?: salon_apartadoUpdateManyWithoutHorarioNestedInput
  }

  export type horarioUncheckedUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutHorarioNestedInput
  }

  export type materiaUpsertWithoutClase_programadaInput = {
    update: XOR<materiaUpdateWithoutClase_programadaInput, materiaUncheckedUpdateWithoutClase_programadaInput>
    create: XOR<materiaCreateWithoutClase_programadaInput, materiaUncheckedCreateWithoutClase_programadaInput>
    where?: materiaWhereInput
  }

  export type materiaUpdateToOneWithWhereWithoutClase_programadaInput = {
    where?: materiaWhereInput
    data: XOR<materiaUpdateWithoutClase_programadaInput, materiaUncheckedUpdateWithoutClase_programadaInput>
  }

  export type materiaUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUpdateManyWithoutMateriaNestedInput
  }

  export type materiaUncheckedUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type profesorUpsertWithoutClase_programadaInput = {
    update: XOR<profesorUpdateWithoutClase_programadaInput, profesorUncheckedUpdateWithoutClase_programadaInput>
    create: XOR<profesorCreateWithoutClase_programadaInput, profesorUncheckedCreateWithoutClase_programadaInput>
    where?: profesorWhereInput
  }

  export type profesorUpdateToOneWithWhereWithoutClase_programadaInput = {
    where?: profesorWhereInput
    data: XOR<profesorUpdateWithoutClase_programadaInput, profesorUncheckedUpdateWithoutClase_programadaInput>
  }

  export type profesorUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUpdateManyWithoutProfesorNestedInput
  }

  export type profesorUncheckedUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutProfesorNestedInput
  }

  export type salonUpsertWithoutClase_programadaInput = {
    update: XOR<salonUpdateWithoutClase_programadaInput, salonUncheckedUpdateWithoutClase_programadaInput>
    create: XOR<salonCreateWithoutClase_programadaInput, salonUncheckedCreateWithoutClase_programadaInput>
    where?: salonWhereInput
  }

  export type salonUpdateToOneWithWhereWithoutClase_programadaInput = {
    where?: salonWhereInput
    data: XOR<salonUpdateWithoutClase_programadaInput, salonUncheckedUpdateWithoutClase_programadaInput>
  }

  export type salonUpdateWithoutClase_programadaInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUpdateManyWithoutSalonNestedInput
  }

  export type salonUncheckedUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    salon_apartado?: salon_apartadoUncheckedUpdateManyWithoutSalonNestedInput
  }

  export type clase_registroUpsertWithWhereUniqueWithoutClase_programadaInput = {
    where: clase_registroWhereUniqueInput
    update: XOR<clase_registroUpdateWithoutClase_programadaInput, clase_registroUncheckedUpdateWithoutClase_programadaInput>
    create: XOR<clase_registroCreateWithoutClase_programadaInput, clase_registroUncheckedCreateWithoutClase_programadaInput>
  }

  export type clase_registroUpdateWithWhereUniqueWithoutClase_programadaInput = {
    where: clase_registroWhereUniqueInput
    data: XOR<clase_registroUpdateWithoutClase_programadaInput, clase_registroUncheckedUpdateWithoutClase_programadaInput>
  }

  export type clase_registroUpdateManyWithWhereWithoutClase_programadaInput = {
    where: clase_registroScalarWhereInput
    data: XOR<clase_registroUpdateManyMutationInput, clase_registroUncheckedUpdateManyWithoutClase_programadaInput>
  }

  export type clase_registroScalarWhereInput = {
    AND?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
    OR?: clase_registroScalarWhereInput[]
    NOT?: clase_registroScalarWhereInput | clase_registroScalarWhereInput[]
    id?: IntFilter<"clase_registro"> | number
    fecha?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    clase_programada_id?: IntNullableFilter<"clase_registro"> | number | null
    salon_apartado_id?: IntNullableFilter<"clase_registro"> | number | null
    hora_llegada?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    hora_salida?: DateTimeNullableFilter<"clase_registro"> | Date | string | null
    actividad?: StringNullableFilter<"clase_registro"> | string | null
    asistencia?: IntNullableFilter<"clase_registro"> | number | null
  }

  export type clase_programadaCreateWithoutClase_registroInput = {
    dia_semana: number
    horario?: horarioCreateNestedOneWithoutClase_programadaInput
    materia?: materiaCreateNestedOneWithoutClase_programadaInput
    profesor?: profesorCreateNestedOneWithoutClase_programadaInput
    salon?: salonCreateNestedOneWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateWithoutClase_registroInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
  }

  export type clase_programadaCreateOrConnectWithoutClase_registroInput = {
    where: clase_programadaWhereUniqueInput
    create: XOR<clase_programadaCreateWithoutClase_registroInput, clase_programadaUncheckedCreateWithoutClase_registroInput>
  }

  export type salon_apartadoCreateWithoutClase_registroInput = {
    fecha: Date | string
    alumno: number
    horario?: horarioCreateNestedOneWithoutSalon_apartadoInput
    materia?: materiaCreateNestedOneWithoutSalon_apartadoInput
    profesor?: profesorCreateNestedOneWithoutSalon_apartadoInput
    salon?: salonCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateWithoutClase_registroInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
  }

  export type salon_apartadoCreateOrConnectWithoutClase_registroInput = {
    where: salon_apartadoWhereUniqueInput
    create: XOR<salon_apartadoCreateWithoutClase_registroInput, salon_apartadoUncheckedCreateWithoutClase_registroInput>
  }

  export type clase_programadaUpsertWithoutClase_registroInput = {
    update: XOR<clase_programadaUpdateWithoutClase_registroInput, clase_programadaUncheckedUpdateWithoutClase_registroInput>
    create: XOR<clase_programadaCreateWithoutClase_registroInput, clase_programadaUncheckedCreateWithoutClase_registroInput>
    where?: clase_programadaWhereInput
  }

  export type clase_programadaUpdateToOneWithWhereWithoutClase_registroInput = {
    where?: clase_programadaWhereInput
    data: XOR<clase_programadaUpdateWithoutClase_registroInput, clase_programadaUncheckedUpdateWithoutClase_registroInput>
  }

  export type clase_programadaUpdateWithoutClase_registroInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutClase_programadaNestedInput
    materia?: materiaUpdateOneWithoutClase_programadaNestedInput
    profesor?: profesorUpdateOneWithoutClase_programadaNestedInput
    salon?: salonUpdateOneWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateWithoutClase_registroInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type salon_apartadoUpsertWithoutClase_registroInput = {
    update: XOR<salon_apartadoUpdateWithoutClase_registroInput, salon_apartadoUncheckedUpdateWithoutClase_registroInput>
    create: XOR<salon_apartadoCreateWithoutClase_registroInput, salon_apartadoUncheckedCreateWithoutClase_registroInput>
    where?: salon_apartadoWhereInput
  }

  export type salon_apartadoUpdateToOneWithWhereWithoutClase_registroInput = {
    where?: salon_apartadoWhereInput
    data: XOR<salon_apartadoUpdateWithoutClase_registroInput, salon_apartadoUncheckedUpdateWithoutClase_registroInput>
  }

  export type salon_apartadoUpdateWithoutClase_registroInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutSalon_apartadoNestedInput
    materia?: materiaUpdateOneWithoutSalon_apartadoNestedInput
    profesor?: profesorUpdateOneWithoutSalon_apartadoNestedInput
    salon?: salonUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateWithoutClase_registroInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type clase_programadaCreateWithoutHorarioInput = {
    dia_semana: number
    materia?: materiaCreateNestedOneWithoutClase_programadaInput
    profesor?: profesorCreateNestedOneWithoutClase_programadaInput
    salon?: salonCreateNestedOneWithoutClase_programadaInput
    clase_registro?: clase_registroCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateWithoutHorarioInput = {
    id?: number
    dia_semana: number
    salon_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaCreateOrConnectWithoutHorarioInput = {
    where: clase_programadaWhereUniqueInput
    create: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput>
  }

  export type clase_programadaCreateManyHorarioInputEnvelope = {
    data: clase_programadaCreateManyHorarioInput | clase_programadaCreateManyHorarioInput[]
    skipDuplicates?: boolean
  }

  export type salon_apartadoCreateWithoutHorarioInput = {
    fecha: Date | string
    alumno: number
    clase_registro?: clase_registroCreateNestedManyWithoutSalon_apartadoInput
    materia?: materiaCreateNestedOneWithoutSalon_apartadoInput
    profesor?: profesorCreateNestedOneWithoutSalon_apartadoInput
    salon?: salonCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateWithoutHorarioInput = {
    id?: number
    fecha: Date | string
    salon_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput
  }

  export type salon_apartadoCreateOrConnectWithoutHorarioInput = {
    where: salon_apartadoWhereUniqueInput
    create: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput>
  }

  export type salon_apartadoCreateManyHorarioInputEnvelope = {
    data: salon_apartadoCreateManyHorarioInput | salon_apartadoCreateManyHorarioInput[]
    skipDuplicates?: boolean
  }

  export type clase_programadaUpsertWithWhereUniqueWithoutHorarioInput = {
    where: clase_programadaWhereUniqueInput
    update: XOR<clase_programadaUpdateWithoutHorarioInput, clase_programadaUncheckedUpdateWithoutHorarioInput>
    create: XOR<clase_programadaCreateWithoutHorarioInput, clase_programadaUncheckedCreateWithoutHorarioInput>
  }

  export type clase_programadaUpdateWithWhereUniqueWithoutHorarioInput = {
    where: clase_programadaWhereUniqueInput
    data: XOR<clase_programadaUpdateWithoutHorarioInput, clase_programadaUncheckedUpdateWithoutHorarioInput>
  }

  export type clase_programadaUpdateManyWithWhereWithoutHorarioInput = {
    where: clase_programadaScalarWhereInput
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyWithoutHorarioInput>
  }

  export type clase_programadaScalarWhereInput = {
    AND?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
    OR?: clase_programadaScalarWhereInput[]
    NOT?: clase_programadaScalarWhereInput | clase_programadaScalarWhereInput[]
    id?: IntFilter<"clase_programada"> | number
    dia_semana?: IntFilter<"clase_programada"> | number
    horario_id?: IntNullableFilter<"clase_programada"> | number | null
    salon_id?: IntNullableFilter<"clase_programada"> | number | null
    materia_id?: IntNullableFilter<"clase_programada"> | number | null
    profesor_id?: IntNullableFilter<"clase_programada"> | number | null
  }

  export type salon_apartadoUpsertWithWhereUniqueWithoutHorarioInput = {
    where: salon_apartadoWhereUniqueInput
    update: XOR<salon_apartadoUpdateWithoutHorarioInput, salon_apartadoUncheckedUpdateWithoutHorarioInput>
    create: XOR<salon_apartadoCreateWithoutHorarioInput, salon_apartadoUncheckedCreateWithoutHorarioInput>
  }

  export type salon_apartadoUpdateWithWhereUniqueWithoutHorarioInput = {
    where: salon_apartadoWhereUniqueInput
    data: XOR<salon_apartadoUpdateWithoutHorarioInput, salon_apartadoUncheckedUpdateWithoutHorarioInput>
  }

  export type salon_apartadoUpdateManyWithWhereWithoutHorarioInput = {
    where: salon_apartadoScalarWhereInput
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyWithoutHorarioInput>
  }

  export type salon_apartadoScalarWhereInput = {
    AND?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
    OR?: salon_apartadoScalarWhereInput[]
    NOT?: salon_apartadoScalarWhereInput | salon_apartadoScalarWhereInput[]
    id?: IntFilter<"salon_apartado"> | number
    fecha?: DateTimeFilter<"salon_apartado"> | Date | string
    horario_id?: IntNullableFilter<"salon_apartado"> | number | null
    salon_id?: IntNullableFilter<"salon_apartado"> | number | null
    profesor_id?: IntNullableFilter<"salon_apartado"> | number | null
    materia_id?: IntNullableFilter<"salon_apartado"> | number | null
    alumno?: IntFilter<"salon_apartado"> | number
  }

  export type clase_programadaCreateWithoutMateriaInput = {
    dia_semana: number
    horario?: horarioCreateNestedOneWithoutClase_programadaInput
    profesor?: profesorCreateNestedOneWithoutClase_programadaInput
    salon?: salonCreateNestedOneWithoutClase_programadaInput
    clase_registro?: clase_registroCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateWithoutMateriaInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaCreateOrConnectWithoutMateriaInput = {
    where: clase_programadaWhereUniqueInput
    create: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput>
  }

  export type clase_programadaCreateManyMateriaInputEnvelope = {
    data: clase_programadaCreateManyMateriaInput | clase_programadaCreateManyMateriaInput[]
    skipDuplicates?: boolean
  }

  export type salon_apartadoCreateWithoutMateriaInput = {
    fecha: Date | string
    alumno: number
    clase_registro?: clase_registroCreateNestedManyWithoutSalon_apartadoInput
    horario?: horarioCreateNestedOneWithoutSalon_apartadoInput
    profesor?: profesorCreateNestedOneWithoutSalon_apartadoInput
    salon?: salonCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateWithoutMateriaInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    alumno: number
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput
  }

  export type salon_apartadoCreateOrConnectWithoutMateriaInput = {
    where: salon_apartadoWhereUniqueInput
    create: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput>
  }

  export type salon_apartadoCreateManyMateriaInputEnvelope = {
    data: salon_apartadoCreateManyMateriaInput | salon_apartadoCreateManyMateriaInput[]
    skipDuplicates?: boolean
  }

  export type clase_programadaUpsertWithWhereUniqueWithoutMateriaInput = {
    where: clase_programadaWhereUniqueInput
    update: XOR<clase_programadaUpdateWithoutMateriaInput, clase_programadaUncheckedUpdateWithoutMateriaInput>
    create: XOR<clase_programadaCreateWithoutMateriaInput, clase_programadaUncheckedCreateWithoutMateriaInput>
  }

  export type clase_programadaUpdateWithWhereUniqueWithoutMateriaInput = {
    where: clase_programadaWhereUniqueInput
    data: XOR<clase_programadaUpdateWithoutMateriaInput, clase_programadaUncheckedUpdateWithoutMateriaInput>
  }

  export type clase_programadaUpdateManyWithWhereWithoutMateriaInput = {
    where: clase_programadaScalarWhereInput
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyWithoutMateriaInput>
  }

  export type salon_apartadoUpsertWithWhereUniqueWithoutMateriaInput = {
    where: salon_apartadoWhereUniqueInput
    update: XOR<salon_apartadoUpdateWithoutMateriaInput, salon_apartadoUncheckedUpdateWithoutMateriaInput>
    create: XOR<salon_apartadoCreateWithoutMateriaInput, salon_apartadoUncheckedCreateWithoutMateriaInput>
  }

  export type salon_apartadoUpdateWithWhereUniqueWithoutMateriaInput = {
    where: salon_apartadoWhereUniqueInput
    data: XOR<salon_apartadoUpdateWithoutMateriaInput, salon_apartadoUncheckedUpdateWithoutMateriaInput>
  }

  export type salon_apartadoUpdateManyWithWhereWithoutMateriaInput = {
    where: salon_apartadoScalarWhereInput
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyWithoutMateriaInput>
  }

  export type clase_programadaCreateWithoutProfesorInput = {
    dia_semana: number
    horario?: horarioCreateNestedOneWithoutClase_programadaInput
    materia?: materiaCreateNestedOneWithoutClase_programadaInput
    salon?: salonCreateNestedOneWithoutClase_programadaInput
    clase_registro?: clase_registroCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateWithoutProfesorInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaCreateOrConnectWithoutProfesorInput = {
    where: clase_programadaWhereUniqueInput
    create: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput>
  }

  export type clase_programadaCreateManyProfesorInputEnvelope = {
    data: clase_programadaCreateManyProfesorInput | clase_programadaCreateManyProfesorInput[]
    skipDuplicates?: boolean
  }

  export type salon_apartadoCreateWithoutProfesorInput = {
    fecha: Date | string
    alumno: number
    clase_registro?: clase_registroCreateNestedManyWithoutSalon_apartadoInput
    horario?: horarioCreateNestedOneWithoutSalon_apartadoInput
    materia?: materiaCreateNestedOneWithoutSalon_apartadoInput
    salon?: salonCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateWithoutProfesorInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    alumno: number
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput
  }

  export type salon_apartadoCreateOrConnectWithoutProfesorInput = {
    where: salon_apartadoWhereUniqueInput
    create: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput>
  }

  export type salon_apartadoCreateManyProfesorInputEnvelope = {
    data: salon_apartadoCreateManyProfesorInput | salon_apartadoCreateManyProfesorInput[]
    skipDuplicates?: boolean
  }

  export type clase_programadaUpsertWithWhereUniqueWithoutProfesorInput = {
    where: clase_programadaWhereUniqueInput
    update: XOR<clase_programadaUpdateWithoutProfesorInput, clase_programadaUncheckedUpdateWithoutProfesorInput>
    create: XOR<clase_programadaCreateWithoutProfesorInput, clase_programadaUncheckedCreateWithoutProfesorInput>
  }

  export type clase_programadaUpdateWithWhereUniqueWithoutProfesorInput = {
    where: clase_programadaWhereUniqueInput
    data: XOR<clase_programadaUpdateWithoutProfesorInput, clase_programadaUncheckedUpdateWithoutProfesorInput>
  }

  export type clase_programadaUpdateManyWithWhereWithoutProfesorInput = {
    where: clase_programadaScalarWhereInput
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyWithoutProfesorInput>
  }

  export type salon_apartadoUpsertWithWhereUniqueWithoutProfesorInput = {
    where: salon_apartadoWhereUniqueInput
    update: XOR<salon_apartadoUpdateWithoutProfesorInput, salon_apartadoUncheckedUpdateWithoutProfesorInput>
    create: XOR<salon_apartadoCreateWithoutProfesorInput, salon_apartadoUncheckedCreateWithoutProfesorInput>
  }

  export type salon_apartadoUpdateWithWhereUniqueWithoutProfesorInput = {
    where: salon_apartadoWhereUniqueInput
    data: XOR<salon_apartadoUpdateWithoutProfesorInput, salon_apartadoUncheckedUpdateWithoutProfesorInput>
  }

  export type salon_apartadoUpdateManyWithWhereWithoutProfesorInput = {
    where: salon_apartadoScalarWhereInput
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyWithoutProfesorInput>
  }

  export type clase_programadaCreateWithoutSalonInput = {
    dia_semana: number
    horario?: horarioCreateNestedOneWithoutClase_programadaInput
    materia?: materiaCreateNestedOneWithoutClase_programadaInput
    profesor?: profesorCreateNestedOneWithoutClase_programadaInput
    clase_registro?: clase_registroCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaUncheckedCreateWithoutSalonInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutClase_programadaInput
  }

  export type clase_programadaCreateOrConnectWithoutSalonInput = {
    where: clase_programadaWhereUniqueInput
    create: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput>
  }

  export type clase_programadaCreateManySalonInputEnvelope = {
    data: clase_programadaCreateManySalonInput | clase_programadaCreateManySalonInput[]
    skipDuplicates?: boolean
  }

  export type salon_apartadoCreateWithoutSalonInput = {
    fecha: Date | string
    alumno: number
    clase_registro?: clase_registroCreateNestedManyWithoutSalon_apartadoInput
    horario?: horarioCreateNestedOneWithoutSalon_apartadoInput
    materia?: materiaCreateNestedOneWithoutSalon_apartadoInput
    profesor?: profesorCreateNestedOneWithoutSalon_apartadoInput
  }

  export type salon_apartadoUncheckedCreateWithoutSalonInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
    clase_registro?: clase_registroUncheckedCreateNestedManyWithoutSalon_apartadoInput
  }

  export type salon_apartadoCreateOrConnectWithoutSalonInput = {
    where: salon_apartadoWhereUniqueInput
    create: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput>
  }

  export type salon_apartadoCreateManySalonInputEnvelope = {
    data: salon_apartadoCreateManySalonInput | salon_apartadoCreateManySalonInput[]
    skipDuplicates?: boolean
  }

  export type clase_programadaUpsertWithWhereUniqueWithoutSalonInput = {
    where: clase_programadaWhereUniqueInput
    update: XOR<clase_programadaUpdateWithoutSalonInput, clase_programadaUncheckedUpdateWithoutSalonInput>
    create: XOR<clase_programadaCreateWithoutSalonInput, clase_programadaUncheckedCreateWithoutSalonInput>
  }

  export type clase_programadaUpdateWithWhereUniqueWithoutSalonInput = {
    where: clase_programadaWhereUniqueInput
    data: XOR<clase_programadaUpdateWithoutSalonInput, clase_programadaUncheckedUpdateWithoutSalonInput>
  }

  export type clase_programadaUpdateManyWithWhereWithoutSalonInput = {
    where: clase_programadaScalarWhereInput
    data: XOR<clase_programadaUpdateManyMutationInput, clase_programadaUncheckedUpdateManyWithoutSalonInput>
  }

  export type salon_apartadoUpsertWithWhereUniqueWithoutSalonInput = {
    where: salon_apartadoWhereUniqueInput
    update: XOR<salon_apartadoUpdateWithoutSalonInput, salon_apartadoUncheckedUpdateWithoutSalonInput>
    create: XOR<salon_apartadoCreateWithoutSalonInput, salon_apartadoUncheckedCreateWithoutSalonInput>
  }

  export type salon_apartadoUpdateWithWhereUniqueWithoutSalonInput = {
    where: salon_apartadoWhereUniqueInput
    data: XOR<salon_apartadoUpdateWithoutSalonInput, salon_apartadoUncheckedUpdateWithoutSalonInput>
  }

  export type salon_apartadoUpdateManyWithWhereWithoutSalonInput = {
    where: salon_apartadoScalarWhereInput
    data: XOR<salon_apartadoUpdateManyMutationInput, salon_apartadoUncheckedUpdateManyWithoutSalonInput>
  }

  export type clase_registroCreateWithoutSalon_apartadoInput = {
    fecha?: Date | string | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
    clase_programada?: clase_programadaCreateNestedOneWithoutClase_registroInput
  }

  export type clase_registroUncheckedCreateWithoutSalon_apartadoInput = {
    id?: number
    fecha?: Date | string | null
    clase_programada_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroCreateOrConnectWithoutSalon_apartadoInput = {
    where: clase_registroWhereUniqueInput
    create: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type clase_registroCreateManySalon_apartadoInputEnvelope = {
    data: clase_registroCreateManySalon_apartadoInput | clase_registroCreateManySalon_apartadoInput[]
    skipDuplicates?: boolean
  }

  export type horarioCreateWithoutSalon_apartadoInput = {
    hora_entrada: Date | string
    hora_salida: Date | string
    clase_programada?: clase_programadaCreateNestedManyWithoutHorarioInput
  }

  export type horarioUncheckedCreateWithoutSalon_apartadoInput = {
    id?: number
    hora_entrada: Date | string
    hora_salida: Date | string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutHorarioInput
  }

  export type horarioCreateOrConnectWithoutSalon_apartadoInput = {
    where: horarioWhereUniqueInput
    create: XOR<horarioCreateWithoutSalon_apartadoInput, horarioUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type materiaCreateWithoutSalon_apartadoInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    clase_programada?: clase_programadaCreateNestedManyWithoutMateriaInput
  }

  export type materiaUncheckedCreateWithoutSalon_apartadoInput = {
    id: number
    nombre: string
    alumnos_inscritos: number
    modalidad: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type materiaCreateOrConnectWithoutSalon_apartadoInput = {
    where: materiaWhereUniqueInput
    create: XOR<materiaCreateWithoutSalon_apartadoInput, materiaUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type profesorCreateWithoutSalon_apartadoInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    clase_programada?: clase_programadaCreateNestedManyWithoutProfesorInput
  }

  export type profesorUncheckedCreateWithoutSalon_apartadoInput = {
    id: number
    nombre: string
    paterno: string
    materno: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutProfesorInput
  }

  export type profesorCreateOrConnectWithoutSalon_apartadoInput = {
    where: profesorWhereUniqueInput
    create: XOR<profesorCreateWithoutSalon_apartadoInput, profesorUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type salonCreateWithoutSalon_apartadoInput = {
    nombre: string
    clase_programada?: clase_programadaCreateNestedManyWithoutSalonInput
  }

  export type salonUncheckedCreateWithoutSalon_apartadoInput = {
    id?: number
    nombre: string
    clase_programada?: clase_programadaUncheckedCreateNestedManyWithoutSalonInput
  }

  export type salonCreateOrConnectWithoutSalon_apartadoInput = {
    where: salonWhereUniqueInput
    create: XOR<salonCreateWithoutSalon_apartadoInput, salonUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type clase_registroUpsertWithWhereUniqueWithoutSalon_apartadoInput = {
    where: clase_registroWhereUniqueInput
    update: XOR<clase_registroUpdateWithoutSalon_apartadoInput, clase_registroUncheckedUpdateWithoutSalon_apartadoInput>
    create: XOR<clase_registroCreateWithoutSalon_apartadoInput, clase_registroUncheckedCreateWithoutSalon_apartadoInput>
  }

  export type clase_registroUpdateWithWhereUniqueWithoutSalon_apartadoInput = {
    where: clase_registroWhereUniqueInput
    data: XOR<clase_registroUpdateWithoutSalon_apartadoInput, clase_registroUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type clase_registroUpdateManyWithWhereWithoutSalon_apartadoInput = {
    where: clase_registroScalarWhereInput
    data: XOR<clase_registroUpdateManyMutationInput, clase_registroUncheckedUpdateManyWithoutSalon_apartadoInput>
  }

  export type horarioUpsertWithoutSalon_apartadoInput = {
    update: XOR<horarioUpdateWithoutSalon_apartadoInput, horarioUncheckedUpdateWithoutSalon_apartadoInput>
    create: XOR<horarioCreateWithoutSalon_apartadoInput, horarioUncheckedCreateWithoutSalon_apartadoInput>
    where?: horarioWhereInput
  }

  export type horarioUpdateToOneWithWhereWithoutSalon_apartadoInput = {
    where?: horarioWhereInput
    data: XOR<horarioUpdateWithoutSalon_apartadoInput, horarioUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type horarioUpdateWithoutSalon_apartadoInput = {
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    clase_programada?: clase_programadaUpdateManyWithoutHorarioNestedInput
  }

  export type horarioUncheckedUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    hora_entrada?: DateTimeFieldUpdateOperationsInput | Date | string
    hora_salida?: DateTimeFieldUpdateOperationsInput | Date | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutHorarioNestedInput
  }

  export type materiaUpsertWithoutSalon_apartadoInput = {
    update: XOR<materiaUpdateWithoutSalon_apartadoInput, materiaUncheckedUpdateWithoutSalon_apartadoInput>
    create: XOR<materiaCreateWithoutSalon_apartadoInput, materiaUncheckedCreateWithoutSalon_apartadoInput>
    where?: materiaWhereInput
  }

  export type materiaUpdateToOneWithWhereWithoutSalon_apartadoInput = {
    where?: materiaWhereInput
    data: XOR<materiaUpdateWithoutSalon_apartadoInput, materiaUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type materiaUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutMateriaNestedInput
  }

  export type materiaUncheckedUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    alumnos_inscritos?: IntFieldUpdateOperationsInput | number
    modalidad?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type profesorUpsertWithoutSalon_apartadoInput = {
    update: XOR<profesorUpdateWithoutSalon_apartadoInput, profesorUncheckedUpdateWithoutSalon_apartadoInput>
    create: XOR<profesorCreateWithoutSalon_apartadoInput, profesorUncheckedCreateWithoutSalon_apartadoInput>
    where?: profesorWhereInput
  }

  export type profesorUpdateToOneWithWhereWithoutSalon_apartadoInput = {
    where?: profesorWhereInput
    data: XOR<profesorUpdateWithoutSalon_apartadoInput, profesorUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type profesorUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutProfesorNestedInput
  }

  export type profesorUncheckedUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    paterno?: StringFieldUpdateOperationsInput | string
    materno?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutProfesorNestedInput
  }

  export type salonUpsertWithoutSalon_apartadoInput = {
    update: XOR<salonUpdateWithoutSalon_apartadoInput, salonUncheckedUpdateWithoutSalon_apartadoInput>
    create: XOR<salonCreateWithoutSalon_apartadoInput, salonUncheckedCreateWithoutSalon_apartadoInput>
    where?: salonWhereInput
  }

  export type salonUpdateToOneWithWhereWithoutSalon_apartadoInput = {
    where?: salonWhereInput
    data: XOR<salonUpdateWithoutSalon_apartadoInput, salonUncheckedUpdateWithoutSalon_apartadoInput>
  }

  export type salonUpdateWithoutSalon_apartadoInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUpdateManyWithoutSalonNestedInput
  }

  export type salonUncheckedUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    clase_programada?: clase_programadaUncheckedUpdateManyWithoutSalonNestedInput
  }

  export type clase_registroCreateManyClase_programadaInput = {
    id?: number
    fecha?: Date | string | null
    salon_apartado_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroUpdateWithoutClase_programadaInput = {
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
    salon_apartado?: salon_apartadoUpdateOneWithoutClase_registroNestedInput
  }

  export type clase_registroUncheckedUpdateWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    salon_apartado_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_registroUncheckedUpdateManyWithoutClase_programadaInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    salon_apartado_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_programadaCreateManyHorarioInput = {
    id?: number
    dia_semana: number
    salon_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
  }

  export type salon_apartadoCreateManyHorarioInput = {
    id?: number
    fecha: Date | string
    salon_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
  }

  export type clase_programadaUpdateWithoutHorarioInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    materia?: materiaUpdateOneWithoutClase_programadaNestedInput
    profesor?: profesorUpdateOneWithoutClase_programadaNestedInput
    salon?: salonUpdateOneWithoutClase_programadaNestedInput
    clase_registro?: clase_registroUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateWithoutHorarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    clase_registro?: clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateManyWithoutHorarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type salon_apartadoUpdateWithoutHorarioInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUpdateManyWithoutSalon_apartadoNestedInput
    materia?: materiaUpdateOneWithoutSalon_apartadoNestedInput
    profesor?: profesorUpdateOneWithoutSalon_apartadoNestedInput
    salon?: salonUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateWithoutHorarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateManyWithoutHorarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type clase_programadaCreateManyMateriaInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
  }

  export type salon_apartadoCreateManyMateriaInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    profesor_id?: number | null
    alumno: number
  }

  export type clase_programadaUpdateWithoutMateriaInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutClase_programadaNestedInput
    profesor?: profesorUpdateOneWithoutClase_programadaNestedInput
    salon?: salonUpdateOneWithoutClase_programadaNestedInput
    clase_registro?: clase_registroUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    clase_registro?: clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateManyWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type salon_apartadoUpdateWithoutMateriaInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUpdateManyWithoutSalon_apartadoNestedInput
    horario?: horarioUpdateOneWithoutSalon_apartadoNestedInput
    profesor?: profesorUpdateOneWithoutSalon_apartadoNestedInput
    salon?: salonUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateManyWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type clase_programadaCreateManyProfesorInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
  }

  export type salon_apartadoCreateManyProfesorInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    salon_id?: number | null
    materia_id?: number | null
    alumno: number
  }

  export type clase_programadaUpdateWithoutProfesorInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutClase_programadaNestedInput
    materia?: materiaUpdateOneWithoutClase_programadaNestedInput
    salon?: salonUpdateOneWithoutClase_programadaNestedInput
    clase_registro?: clase_registroUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateWithoutProfesorInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    clase_registro?: clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateManyWithoutProfesorInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type salon_apartadoUpdateWithoutProfesorInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUpdateManyWithoutSalon_apartadoNestedInput
    horario?: horarioUpdateOneWithoutSalon_apartadoNestedInput
    materia?: materiaUpdateOneWithoutSalon_apartadoNestedInput
    salon?: salonUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateWithoutProfesorInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateManyWithoutProfesorInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    salon_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type clase_programadaCreateManySalonInput = {
    id?: number
    dia_semana: number
    horario_id?: number | null
    materia_id?: number | null
    profesor_id?: number | null
  }

  export type salon_apartadoCreateManySalonInput = {
    id?: number
    fecha: Date | string
    horario_id?: number | null
    profesor_id?: number | null
    materia_id?: number | null
    alumno: number
  }

  export type clase_programadaUpdateWithoutSalonInput = {
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario?: horarioUpdateOneWithoutClase_programadaNestedInput
    materia?: materiaUpdateOneWithoutClase_programadaNestedInput
    profesor?: profesorUpdateOneWithoutClase_programadaNestedInput
    clase_registro?: clase_registroUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateWithoutSalonInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    clase_registro?: clase_registroUncheckedUpdateManyWithoutClase_programadaNestedInput
  }

  export type clase_programadaUncheckedUpdateManyWithoutSalonInput = {
    id?: IntFieldUpdateOperationsInput | number
    dia_semana?: IntFieldUpdateOperationsInput | number
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type salon_apartadoUpdateWithoutSalonInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUpdateManyWithoutSalon_apartadoNestedInput
    horario?: horarioUpdateOneWithoutSalon_apartadoNestedInput
    materia?: materiaUpdateOneWithoutSalon_apartadoNestedInput
    profesor?: profesorUpdateOneWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateWithoutSalonInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
    clase_registro?: clase_registroUncheckedUpdateManyWithoutSalon_apartadoNestedInput
  }

  export type salon_apartadoUncheckedUpdateManyWithoutSalonInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    horario_id?: NullableIntFieldUpdateOperationsInput | number | null
    profesor_id?: NullableIntFieldUpdateOperationsInput | number | null
    materia_id?: NullableIntFieldUpdateOperationsInput | number | null
    alumno?: IntFieldUpdateOperationsInput | number
  }

  export type clase_registroCreateManySalon_apartadoInput = {
    id?: number
    fecha?: Date | string | null
    clase_programada_id?: number | null
    hora_llegada?: Date | string | null
    hora_salida?: Date | string | null
    actividad?: string | null
    asistencia?: number | null
  }

  export type clase_registroUpdateWithoutSalon_apartadoInput = {
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
    clase_programada?: clase_programadaUpdateOneWithoutClase_registroNestedInput
  }

  export type clase_registroUncheckedUpdateWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clase_programada_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type clase_registroUncheckedUpdateManyWithoutSalon_apartadoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clase_programada_id?: NullableIntFieldUpdateOperationsInput | number | null
    hora_llegada?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    hora_salida?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    actividad?: NullableStringFieldUpdateOperationsInput | string | null
    asistencia?: NullableIntFieldUpdateOperationsInput | number | null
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
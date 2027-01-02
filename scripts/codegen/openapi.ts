import assert from "node:assert/strict";

// The subset of Apple's pinned OpenAPI document used by the generators.
export interface Schema {
  $ref?: string;
  type?: string;
  format?: string;
  enum?: string[];
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  nullable?: boolean;
  additionalProperties?: boolean | Schema;
  maximum?: number;
  allOf?: Schema[];
  anyOf?: Schema[];
  oneOf?: Schema[];
}

export interface Parameter {
  name: string;
  in: string;
  required?: boolean;
  style?: string;
  explode?: boolean;
  schema: Schema;
}

export interface Message {
  content?: Record<string, { schema: Schema }>;
}

export interface Operation {
  operationId: string;
  parameters?: Parameter[];
  deprecated?: boolean;
  requestBody?: Required<Message> & { required?: boolean };
  responses: Record<string, Message>;
}

export type PathItem = {
  parameters?: Parameter[];
  get?: Operation;
  post?: Operation;
  patch?: Operation;
  delete?: Operation;
};

export interface Specification {
  openapi: string;
  info: { version: string };
  paths: Record<string, PathItem>;
  components: { schemas: Record<string, Schema> };
}

export type Route = [
  method: string,
  path: string,
  required: string[],
  body: boolean,
  accept: string[],
];

export function* operationsOf(item: PathItem) {
  for (const [method, operation] of Object.entries<Operation | Parameter[]>(item)) {
    if (method === "parameters") continue;
    assert.ok(
      !Array.isArray(operation) && ["get", "post", "patch", "delete"].includes(method),
      method,
    );
    yield [method, operation] as const;
  }
}

export function ref(schema: Schema) {
  const name = schema.$ref?.split("/").at(-1);
  assert.ok(name !== undefined && name !== "", "Expected a schema reference");
  return name;
}

export function field(schema: Schema, name: string) {
  const property = schema.properties?.[name];
  assert.ok(property, `Missing schema property: ${name}`);
  return property;
}

export function discriminator(schema: Schema) {
  const type = field(schema, "type").enum?.[0];
  assert.ok(type !== undefined && type !== "", "Missing resource type");
  return type;
}

export function jsonSchema(message?: Message) {
  const schema = message?.content?.["application/json"]?.schema;
  assert.ok(schema, "Expected an application/json schema");
  return schema;
}

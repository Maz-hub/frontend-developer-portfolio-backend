import type { Schema, Struct } from '@strapi/strapi';

export interface TechTech extends Struct.ComponentSchema {
  collectionName: 'components_tech_teches';
  info: {
    displayName: 'Tech';
    icon: 'archive';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'tech.tech': TechTech;
    }
  }
}

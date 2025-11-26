interface BaseType {
  name?: any;
  logo?: any;
  title?: any;
  description?: string;
  live_link?: any;
}

export interface projectType extends BaseType {
}
export interface exprienceType extends BaseType {
  date: string;
}

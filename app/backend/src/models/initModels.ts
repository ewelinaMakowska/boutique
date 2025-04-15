import BaseModel from './BaseModel'
import { productPatternAttributes, productPatternOptions } from './ProductPatternConfig'
import { productAttributes, productOptions } from './ProductConfig'
import { productOptionsAttributes, productOptionsOptions } from './ProductOptionsConfig'
import { categoryAttributes, categoryOptions } from './CategoryConfig'
import { filtersAttributes, filtersOptions } from './FiltersConfig'
import { langMappingAttributes, langMappingOptions } from './LangMappingConfig'

export class Product extends BaseModel {}
Product.initModel(productAttributes, productOptions)


export class ProductPattern extends BaseModel {}
ProductPattern.initModel(productPatternAttributes, productPatternOptions)

export class ProductOptions extends BaseModel {}
ProductOptions.initModel(productOptionsAttributes, productOptionsOptions)

export class Category extends BaseModel {}
Category.initModel(categoryAttributes, categoryOptions)

export class Filters extends BaseModel {}
Filters.initModel(filtersAttributes, filtersOptions)

export class LangMapping extends BaseModel {}
LangMapping.initModel(langMappingAttributes, langMappingOptions)

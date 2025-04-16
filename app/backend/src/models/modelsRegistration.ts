import BaseModel from './BaseModel'
import { ProductPattern, productPatternAttributes, productPatternOptions } from './ProductPatternConfig'
import { Product, productAttributes, productOptions } from './ProductConfig'
import { ProductOptions, productOptionsAttributes, productOptionsOptions } from './ProductOptionsConfig'
import { Category, categoryAttributes, categoryOptions } from './CategoryConfig'
import { Filters, filtersAttributes, filtersOptions } from './FiltersConfig'
import { LangMapping, langMappingAttributes, langMappingOptions } from './LangMappingConfig'

Product.initModel(productAttributes, productOptions)
ProductPattern.initModel(productPatternAttributes, productPatternOptions)
ProductOptions.initModel(productOptionsAttributes, productOptionsOptions)
Category.initModel(categoryAttributes, categoryOptions)
Filters.initModel(filtersAttributes, filtersOptions)
LangMapping.initModel(langMappingAttributes, langMappingOptions)

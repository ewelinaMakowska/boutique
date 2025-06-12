import {
  ProductPattern,
  productPatternAttributes,
  productPatternOptions,
} from './ProductPattern'
import { Product, productAttributes, productOptions } from './Product'
import {
  ProductOptions,
  productOptionsAttributes,
  productOptionsOptions,
} from './ProductOptions'
import { Category, categoryAttributes, categoryOptions } from './Category'
import { Filters, filtersAttributes, filtersOptions } from './Filters'
import {
  LangMapping,
  langMappingAttributes,
  langMappingOptions,
} from './LangMapping'
import {
  Order,
  orderAttributes,
  orderOptions
} from './Order'

Product.initModel(productAttributes, productOptions)
ProductPattern.initModel(productPatternAttributes, productPatternOptions)
ProductOptions.initModel(productOptionsAttributes, productOptionsOptions)
Category.initModel(categoryAttributes, categoryOptions)
Filters.initModel(filtersAttributes, filtersOptions)
LangMapping.initModel(langMappingAttributes, langMappingOptions)
Order.initModel(orderAttributes, orderOptions)

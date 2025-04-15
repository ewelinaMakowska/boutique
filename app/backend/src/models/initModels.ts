import BaseModel from './BaseModel'
import { productPatternAttributes, productPatternOptions } from './ProductPatternConfig'
import { productAttributes, productOptions } from './ProductConfig'
import { productOptionsAttributes, productOptionsOptions } from './ProductOptionsConfig'
import { categoryAttributes, categoryOptions } from './CategoryConfig'
import { filtersAttributes, filtersOptions } from './FiltersConfig'
import { langMappingAttributes, langMappingOptions } from './LangMappingConfig'

export const Product = BaseModel.initModel(productAttributes, productOptions)
export const ProductPattern = BaseModel.initModel(productPatternAttributes, productPatternOptions)
export const ProductOptions = BaseModel.initModel(productOptionsAttributes, productOptionsOptions)
export const Category = BaseModel.initModel(categoryAttributes, categoryOptions)
export const Filters = BaseModel.initModel(filtersAttributes, filtersOptions)
export const LangMapping = BaseModel.initModel(langMappingAttributes, langMappingOptions)

ProductPattern.hasMany(Product, { foreignKey: 'product_pattern_id', as: 'copies' })
Product.belongsTo(ProductPattern, { foreignKey: 'product_pattern_id', as: 'pattern' })

Category.hasMany(Category, { foreignKey: 'parent_id', as: 'subcategories' })
Category.belongsTo(Category, { foreignKey: 'parent_id', as: 'parentCategory' })
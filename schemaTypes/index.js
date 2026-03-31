import category from './category'
import product from './product'
import heroBanner from './heroBanner'
import saleBanner from './saleBanner'
import featuredProducts from './featuredProducts'
import homePage from './homePage'

export const schemaTypes = [
  // Documents
  category,
  product,
  homePage,
  // Objects (used inside documents)
  heroBanner,
  saleBanner,
  featuredProducts,
]

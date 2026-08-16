export interface MenuModifier {
  name: string
  price: number
}

export interface MenuVariant {
  name: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  description: string
  story: string
  ingredients?: string[]
  process?: string
  origin?: string
  price: number
  tags: string[]
  modifiers?: MenuModifier[]
  variants?: MenuVariant[]
}

export interface MenuCategory {
  category: string
  gradientClass: string
  items: MenuItem[]
}

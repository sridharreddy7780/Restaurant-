import {Component} from 'react'
import Header from '../Header'
import MenuCategory from '../MenuCategory'
import Items from '../Items'
import './DishItem.css'

class DishItem extends Component {
  state = {
    disheslist: [],
    selectedCategory: '',
    activeTabId: '',
    restarentDetails: [],
    cartItems: {},
    categories: [],
  }

  componentDidMount() {
    this.ApiCall()
  }

  ApiCall = async () => {
    const Url =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(Url)
    const dataList = await response.json()
    const restarent = {
      restaurantName: dataList[0].restaurant_name,
      restaurantId: dataList[0].restaurant_id,
    }

    const uniqueCategories = []
    const categoryMap = new Map()

    dataList[0].table_menu_list.forEach(item => {
      if (!categoryMap.has(item.menu_category_id)) {
        categoryMap.set(item.menu_category_id, {
          tabId: item.menu_category_id,
          name: item.menu_category,
        })
        uniqueCategories.push({
          tabId: item.menu_category_id,
          name: item.menu_category,
        })
      }
    })

    this.setState({
      disheslist: dataList[0].table_menu_list,
      selectedCategory: uniqueCategories[0]?.name || '',
      activeTabId: uniqueCategories[0]?.tabId || '',
      restarentDetails: restarent,
      categories: uniqueCategories,
    })
  }

  displayCategory = tabId => {
    const {categories} = this.state
    this.setState({
      selectedCategory: categories.find(cat => cat.tabId === tabId).name,
      activeTabId: tabId,
    })
  }

  updateCart = (dishId, count) => {
    this.setState(prevState => {
      const cartItems = {...prevState.cartItems}
      if (count === 0) {
        delete cartItems[dishId]
      } else {
        cartItems[dishId] = count
      }
      return {cartItems}
    })
  }

  render() {
    const {
      disheslist,
      selectedCategory,
      activeTabId,
      restarentDetails,
      cartItems,
      categories,
    } = this.state

    const categoryDishesList = disheslist.filter(
      each => each.menu_category === selectedCategory,
    )

    const totalItemsInCart = Object.values(cartItems).reduce(
      (total, count) => total + count,
      0,
    )

    return (
      <div className="dishes-container">
        <Header
          restarentDetails={restarentDetails}
          cartCount={totalItemsInCart}
        />
        <ul className="categories-list">
          {categories.map(category => (
            <MenuCategory
              key={category.tabId}
              tabDetails={category}
              displayCategory={this.displayCategory}
              isActive={activeTabId === category.tabId}
            />
          ))}
        </ul>
        <div>
          <ul>
            {categoryDishesList.map(eachItem => {
              const data = eachItem.category_dishes.map(eachDish => ({
                dishAvailability: eachDish.dish_Availability,
                dishType: eachDish.dish_Type,
                dishCalories: eachDish.dish_calories,
                dishCurrency: eachDish.dish_currency,
                dishDescription: eachDish.dish_description,
                dishId: eachDish.dish_id,
                dishImage: eachDish.dish_image,
                dishName: eachDish.dish_name,
                dishPrice: eachDish.dish_price,
                addonCat: eachDish.addonCat,
              }))

              return data.map(each => (
                <ul key={each.dishId}>
                  <Items
                    each={each}
                    key={each.dishId}
                    updateCart={this.updateCart}
                    cartCount={cartItems[each.dishId] || 0}
                  />
                </ul>
              ))
            })}
          </ul>
        </div>
      </div>
    )
  }
}

export default DishItem

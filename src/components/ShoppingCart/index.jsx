import {useDispatch, useSelector} from 'react-redux'
import {addItem, removeItem} from '../../actions/cartActions'
import './index.css'

const ShoppingCart = () => {
  const items = useSelector(state => state.items)
  const dispatch = useDispatch()

  const handleAddItem = () => {
    dispatch(addItem())
  }

  const handleRemoveItem = () => {
    dispatch(removeItem())
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <div className="header-title">
          <h1 className="title">Shopping Cart</h1>
        </div>
        <div className="header-description">
          <p className="description">
            Easily add or remove items from your cart
          </p>
        </div>
      </div>
      <div className="cart-details">
        <div className="cart-image-container">
          <img
            src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718272383/cart_zi5vew.png"
            alt="Shopping Cart"
            className="cart-image"
          />
        </div>
        <div className="cart-info">
          <p className="item-count">Items in Cart: {items}</p>
          <div className="cart-buttons">
            <button className="button add-button" onClick={handleAddItem}>
              Add to Cart
            </button>
            <button className="button remove-button" onClick={handleRemoveItem}>
              Remove from Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShoppingCart

import {Component} from 'react'

import Popup from 'reactjs-popup'

import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  state = {
    paymentMethod: '',
    orderPlaced: false,
  }

  onChangePaymentMethod = event => {
    this.setState({paymentMethod: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  render() {
    const {paymentMethod, orderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          const itemsCount = cartList.length

          const totalAmount = cartList.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0,
          )

          return (
            <div className="cart-summary-container">
              <div className="cart-summary-content">
                <h1 className="order-total-heading">
                  Order Total:{' '}
                  <span className="order-total-amount">
                    Rs {totalAmount}/-
                  </span>
                </h1>

                <p className="items-in-cart-text">
                  {itemsCount} Items in cart
                </p>

                <Popup
                  modal
                  trigger={
                    <button type="button" className="checkout-btn">
                      Checkout
                    </button>
                  }
                >
                  {close => (
                    <div className="popup-container">
                      <h1 className="payment-heading">
                        Select Payment Method
                      </h1>

                      <div className="payment-options-container">
                        <label className="payment-option">
                          <input type="radio" disabled />
                          Card
                        </label>

                        <label className="payment-option">
                          <input type="radio" disabled />
                          Net Banking
                        </label>

                        <label className="payment-option">
                          <input type="radio" disabled />
                          UPI
                        </label>

                        <label className="payment-option">
                          <input type="radio" disabled />
                          Wallet
                        </label>

                        <label className="payment-option">
                          <input
                            type="radio"
                            name="payment"
                            value="Cash on Delivery"
                            onChange={this.onChangePaymentMethod}
                          />
                          Cash on Delivery
                        </label>
                      </div>

                      <p className="popup-summary-text">
                        Total Items: {itemsCount}
                      </p>

                      <p className="popup-summary-text">
                        Total Price: Rs {totalAmount}/-
                      </p>

                      {orderPlaced ? (
                        <p className="success-message">
                          Your order has been placed successfully
                        </p>
                      ) : (
                        <button
                          type="button"
                          className="confirm-order-btn"
                          disabled={
                            paymentMethod !== 'Cash on Delivery'
                          }
                          onClick={this.onConfirmOrder}
                        >
                          Confirm Order
                        </button>
                      )}

                      <button
                        type="button"
                        className="close-popup-btn"
                        onClick={() => close()}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </Popup>
              </div>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
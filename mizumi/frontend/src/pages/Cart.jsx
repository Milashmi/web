import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/api';

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutMsg, setCheckoutMsg] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });
  const [referenceNumber, setReferenceNumber] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const fetchCart = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch('http://localhost:5000/api/cart');
      setCart(data.cart || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    setUpdating(true);
    try {
      await apiFetch(`http://localhost:5000/api/cart/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const removeItem = async (id) => {
    setUpdating(true);
    try {
      await apiFetch(`http://localhost:5000/api/cart/${id}`, { method: 'DELETE' });
      fetchCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }
    setShowPaymentModal(true);
  };

  const processCheckout = async () => {
    setCheckoutLoading(true);
    setCheckoutMsg('');
    
    try {
      const orderData = {
        paymentMethod,
        deliveryAddress,
        ...(paymentMethod === 'eSewa' && { referenceNumber })
      };

      const response = await apiFetch('http://localhost:5000/api/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      setOrderDetails(response);
      setShowSuccessModal(true);
      setShowPaymentModal(false);
      fetchCart();
    } catch (err) {
      setCheckoutMsg(err.message);
    } finally {
      setCheckoutLoading(false);
      setTimeout(() => setCheckoutMsg(''), 3000);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.quantity * (item.Product?.price || 0), 0);

  if (loading) return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
    </div>
  );
  
  if (error) return (
    <div className="max-w-4xl mx-auto bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
      {error}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">Your Shopping Cart</h2>
          <p className="text-pink-100 mt-1">Review your items and proceed to checkout</p>
        </div>

      {cart.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-500 mb-6">Add some products to get started!</p>
            <a href="/" className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200">
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="p-6">
            {/* Cart Items */}
            <div className="space-y-4 mb-8">
            {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={`http://localhost:5000/uploads/${item.Product?.image}`}
                  alt={item.Product?.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  onError={e => (e.target.style.display = 'none')}
                />
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.Product?.name}</h3>
                    <p className="text-gray-500 text-sm">{item.Product?.description}</p>
                    <div className="text-pink-600 font-bold">${item.Product?.price}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                        className="px-3 py-1 hover:bg-gray-100 transition-colors duration-200"
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      disabled={updating || item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-3 py-1 border-x border-gray-300">{item.quantity}</span>
                      <button
                        className="px-3 py-1 hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={updating}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="text-red-500 hover:text-red-700 transition-colors duration-200"
                      onClick={() => removeItem(item.id)}
                      disabled={updating}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-pink-600">${total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Proceed to Checkout
              </button>
            </div>

            {checkoutMsg && (
              <div className={`mt-4 p-4 rounded-lg text-center ${
                checkoutMsg.includes('successfully') 
                  ? 'bg-green-50 border border-green-200 text-green-700' 
                  : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {checkoutMsg}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Checkout</h3>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Delivery Address */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Delivery Address</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    value={deliveryAddress.fullName}
                    onChange={(e) => setDeliveryAddress({...deliveryAddress, fullName: e.target.value})}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    value={deliveryAddress.phone}
                    onChange={(e) => setDeliveryAddress({...deliveryAddress, phone: e.target.value})}
                  />
                  <textarea
                    placeholder="Full Address"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    value={deliveryAddress.address}
                    onChange={(e) => setDeliveryAddress({...deliveryAddress, address: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="City"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={deliveryAddress.city}
                      onChange={(e) => setDeliveryAddress({...deliveryAddress, city: e.target.value})}
                    />
                    <input
                      type="text"
                      placeholder="Postal Code"
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={deliveryAddress.postalCode}
                      onChange={(e) => setDeliveryAddress({...deliveryAddress, postalCode: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Payment Method</h4>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium">Cash on Delivery (COD)</div>
                      <div className="text-sm text-gray-500">Pay when you receive your order</div>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="eSewa"
                      checked={paymentMethod === 'eSewa'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium">eSewa Payment</div>
                      <div className="text-sm text-gray-500">Pay online with eSewa</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* eSewa QR Code */}
              {paymentMethod === 'eSewa' && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">eSewa QR Code</h4>
                  <div className="bg-gray-100 p-4 rounded-lg text-center">
                    <div className="w-48 h-48 bg-white mx-auto rounded-lg flex items-center justify-center mb-3 p-4">
                      <img
                        src="http://localhost:5000/uploads/qr.jpeg"
                        alt="eSewa QR Code"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <div className="text-center hidden">
                        <div className="text-4xl mb-2">📱</div>
                        <div className="text-sm text-gray-600">eSewa QR Code</div>
                        <div className="text-xs text-gray-500">Scan to pay</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Scan the QR code with eSewa app and pay ${total.toFixed(2)}
                    </p>
                    <input
                      type="text"
                      placeholder="Enter Reference Number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={referenceNumber}
                      onChange={(e) => setReferenceNumber(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Order Summary</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Delivery:</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-pink-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={processCheckout}
                disabled={checkoutLoading || !deliveryAddress.fullName || !deliveryAddress.phone || !deliveryAddress.address}
                className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkoutLoading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
              <p className="text-gray-600 mb-6">Your order has been placed successfully.</p>
              
              {orderDetails && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Order ID:</span>
                    <span className="text-pink-600 font-bold">#{orderDetails.order?.id}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Total Amount:</span>
                    <span className="text-pink-600 font-bold">${orderDetails.order?.totalAmount}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">Payment Method:</span>
                    <span className="text-gray-600">{orderDetails.order?.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Status:</span>
                    <span className="text-green-600 font-medium">{orderDetails.order?.status}</span>
                  </div>
                </div>
              )}
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors duration-200"
                >
                  Close
                </button>
                <a
                  href="/orders"
                  className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200 text-center"
                >
                  View Orders
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart; 
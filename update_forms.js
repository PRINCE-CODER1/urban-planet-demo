const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');

    // Replace the Global modal select block and button
    const globalPattern = /<div class="form-group">\s*<label>Payment Method \*<\/label>[\s\S]*?<button class="btn-whatsapp" onclick="sendWhatsAppOrder\(\)">\s*<i class="fa-brands fa-whatsapp"><\/i> Checkout via WhatsApp\s*<\/button>/g;
    const globalReplacement = `<div class="form-group">
                <label>Payment Method *</label>
                <select id="globalPaymentMethod" onchange="toggleGlobalUpiField()" style="width: 100%; padding: 15px; border: 1px solid var(--grey-medium); background: var(--white); font-family: inherit; font-size: 0.95rem; outline: none;">
                    <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                    <option value="UPI">UPI</option>
                </select>
            </div>
            <div class="form-group" id="globalUpiGroup" style="display: none; margin-top: 15px;">
                <label>Select UPI App *</label>
                <div class="upi-options" style="display: flex; flex-direction: column; gap: 10px; margin-top:10px;">
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="globalUpiApp" value="Google Pay"> Google Pay</label>
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="globalUpiApp" value="Apple Pay"> Apple Pay</label>
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="globalUpiApp" value="PhonePe"> PhonePe</label>
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="globalUpiApp" value="Paytm"> Paytm</label>
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="globalUpiApp" value="Amazon Pay"> Amazon Pay</label>
                </div>
            </div>

            <button class="btn" onclick="completeOrder()" style="width: 100%; margin-top: 20px;">
                Complete Order
            </button>`;

    content = content.replace(globalPattern, globalReplacement);

    // Replace the Cart specific block
    const cartPattern = /<div class="form-group">\s*<label for="checkoutPaymentMethod">Payment Method \*<\/label>[\s\S]*?<button class="btn-whatsapp" onclick="handleCartCheckout\(\)" style="margin-top: 20px;">\s*<i class="fa-brands fa-whatsapp" style="font-size: 1.2rem;"><\/i>\s*Checkout via WhatsApp\s*<\/button>/g;
    const cartReplacement = `<div class="form-group">
                    <label for="checkoutPaymentMethod">Payment Method *</label>
                    <select id="checkoutPaymentMethod" onchange="toggleCartUpiField()" style="width: 100%; padding: 15px; border: 1px solid var(--grey-medium); background: var(--white); font-family: inherit; font-size: 0.95rem; outline: none;">
                        <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                        <option value="UPI">UPI</option>
                    </select>
                </div>
                <div class="form-group" id="cartUpiGroup" style="display: none; margin-top: 15px;">
                    <label>Select UPI App *</label>
                    <div class="upi-options" style="display: flex; flex-direction: column; gap: 10px; margin-top:10px;">
                        <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="checkoutUpiApp" value="Google Pay"> Google Pay</label>
                        <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="checkoutUpiApp" value="Apple Pay"> Apple Pay</label>
                        <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="checkoutUpiApp" value="PhonePe"> PhonePe</label>
                        <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="checkoutUpiApp" value="Paytm"> Paytm</label>
                        <label style="display: flex; align-items: center; gap: 10px; font-weight: normal; cursor: pointer;"><input type="radio" name="checkoutUpiApp" value="Amazon Pay"> Amazon Pay</label>
                    </div>
                </div>

                <button class="btn" onclick="completeCartOrder()" style="width: 100%; margin-top: 20px;">
                    Complete Order
                </button>`;

    content = content.replace(cartPattern, cartReplacement);

    fs.writeFileSync(f, content);
});

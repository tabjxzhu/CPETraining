/**
 * 
 * @On(event = { "CREATE" }, entity = "custloyal_tabSrv.Purchases")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
*/
module.exports = async function(request, next) {
  const { Purchases, Customers } = cds.entities;

  // Extract purchase data from the request
  const { purchaseValue, customer_ID } = request.data;

  // Calculate reward points
  const rewardPoints = Math.floor(purchaseValue / 10);

  // Update the purchase data with calculated reward points
  request.data.rewardPoints = rewardPoints;

  // Retrieve the related customer
  const customer = await SELECT.one.from(Customers).where({ ID: customer_ID });

  // Ensure customer exists
  if (customer) {
    // Update customer's total purchase value and total reward points
    customer.totalPurchaseValue += purchaseValue;
    customer.totalRewardPoints += rewardPoints;

    // Update the customer entity
    await UPDATE(Customers).set({
      totalPurchaseValue: customer.totalPurchaseValue,
      totalRewardPoints: customer.totalRewardPoints
    }).where({ ID: customer_ID });
  }

  // Proceed to the next handler
  return next();
}
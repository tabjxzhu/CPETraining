/**
 * 
 * @On(event = { "CREATE" }, entity = "custloyal_tabSrv.Redemptions")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
*/
module.exports = async function(request, next) {
    const { Redemptions, Customers } = cds.entities;
    
    // Extract the redemption details from the request data
    const { customer_ID, redeemedAmount } = request.data;

    // Ensure customer_ID and redeemedAmount are defined
    if (customer_ID !== undefined && redeemedAmount !== undefined) {
        // Fetch the related customer
        const customer = await SELECT.one.from(Customers).where({ ID: customer_ID });

        // Ensure the customer exists
        if (customer) {
            // Update the customer's totalRewardPoints and totalRedeemedRewardPoints
            await UPDATE(Customers).set({
                totalRewardPoints: customer.totalRewardPoints - redeemedAmount,
                totalRedeemedRewardPoints: customer.totalRedeemedRewardPoints + redeemedAmount
            }).where({ ID: customer_ID });
        }
    }

    return next();
}
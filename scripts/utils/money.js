export function formatCurrency(priceCents){
    return (Math.round(priceCents)/100).toFixed(2);
}
export default formatCurrency;

/* now we can import the function without the curly beackets */
/* Each file can only have 1 default export */
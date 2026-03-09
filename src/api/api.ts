import type { RFQItem } from "./model";
export async function getPendingInvoices() {
    const res = await fetch('http://localhost:3000/api/oceanic/invoices', { 
        method: 'GET', 
        headers: { 'Content-Type': 'application/json' } })
    if (!res.ok) {
        console.log('Error cargando Facturas: '+ res.status + ' - ' + res.statusText)
        throw new Error('Failed to fetch pending invoices')}
    const json = await res.json()
    const items: RFQItem[] = JSON.parse(json.data.d)
    console.log(items)
    return items
}



export async function getProducts() {
    const res = await fetch('/products', { 
        method: 'GET', 
        headers: { 'Content-Type': 'application/json' } })
    if (!res.ok) throw new Error('Failed to fetch products')
    return res.json()
}
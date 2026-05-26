import{t as e}from"./client-CLiyNcGD.js";var t={async getByProductId(t,n=0){let r=`/stock_availables?display=full&filter[id_product]=${t}&filter[id_product_attribute]=${n}`;return(await e.get(r)).data},async getAll(){return(await e.get(`/stock_availables?display=full`)).data},async update(t,n){return(await e.put(`/stock_availables/${t}`,n)).data}},n=e=>{let t=new DOMParser().parseFromString(e,`text/xml`),n=[];return t.querySelectorAll(`stock_available`).forEach(e=>{n.push({id:parseInt(e.querySelector(`id`)?.textContent||`0`),id_product:parseInt(e.querySelector(`id_product`)?.textContent||`0`),id_product_attribute:parseInt(e.querySelector(`id_product_attribute`)?.textContent||`0`),id_shop:parseInt(e.querySelector(`id_shop`)?.textContent||`1`),id_shop_group:parseInt(e.querySelector(`id_shop_group`)?.textContent||`0`),quantity:parseInt(e.querySelector(`quantity`)?.textContent||`0`),depends_on_stock:parseInt(e.querySelector(`depends_on_stock`)?.textContent||`0`),out_of_stock:parseInt(e.querySelector(`out_of_stock`)?.textContent||`2`),location:e.querySelector(`location`)?.textContent||``})}),n},r={async getByProductId(e,r=0){try{return n(await t.getByProductId(e,r))[0]}catch(t){console.error(`Erreur getByProductId ${e}:`,t);return}},async getAll(){try{return n(await t.getAll())}catch(e){return console.error(`Erreur getAll StockAvailable:`,e),[]}},async updateStock(e,n,r){let i=await this.getByProductId(e,n);if(!i)return;let a=`<?xml version="1.0" encoding="UTF-8"?>
        <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
            <stock_available>
                <id><![CDATA[${i.id}]]></id>
                <id_product><![CDATA[${e}]]></id_product>
                <id_product_attribute><![CDATA[${n}]]></id_product_attribute>
                <id_shop><![CDATA[1]]></id_shop>
                <quantity><![CDATA[${r}]]></quantity>
                <depends_on_stock><![CDATA[0]]></depends_on_stock>
                <out_of_stock><![CDATA[2]]></out_of_stock>
            </stock_available>
        </prestashop>`.trim();await t.update(i.id,a)}};export{r as t};
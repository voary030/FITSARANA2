import{t as e}from"./client-CLiyNcGD.js";var t={async getAll(){return(await e.get(`/stock_deltas?display=full`)).data},async create(t){return(await e.post(`/stock_deltas`,t)).data}},n=e=>{let t=new DOMParser().parseFromString(e,`text/xml`),n=[];return t.querySelectorAll(`stock_delta`).forEach(e=>{n.push({id:parseInt(e.querySelector(`id`)?.textContent||`0`),id_product:parseInt(e.querySelector(`id_product`)?.textContent||`0`),id_product_attribute:parseInt(e.querySelector(`id_product_attribute`)?.textContent||`0`),delta:parseInt(e.querySelector(`delta`)?.textContent||`0`),date_add:e.querySelector(`date_add`)?.textContent||``})}),n},r={async getAll(){try{return n(await t.getAll())}catch(e){return console.error(`Erreur StockDeltaService.getAll:`,e),[]}},async create(e){try{let n=`<?xml version="1.0" encoding="UTF-8"?>
            <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
                <stock_delta>
                    <id_product><![CDATA[${e.id_product}]]></id_product>
                    <id_product_attribute><![CDATA[${e.id_product_attribute}]]></id_product_attribute>
                    <delta><![CDATA[${e.delta}]]></delta>
                    <date_add><![CDATA[${e.date_add}]]></date_add>
                </stock_delta>
            </prestashop>`.trim();await t.create(n)}catch(e){throw console.error(`Erreur StockDeltaService.create:`,e),e}}};export{r as t};
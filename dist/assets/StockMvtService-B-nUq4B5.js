import{t as e}from"./client-CLiyNcGD.js";var t={async getAll(){return(await e.get(`/stock_movements?display=full`)).data},async getById(t){return(await e.get(`/stock_movements/${t}`)).data},async create(t){return(await e.post(`/stock_movements`,t)).data},async update(t,n){return(await e.put(`/stock_movements/${t}`,n)).data},async patch(t,n){return(await e.patch(`/stock_movements/${t}`,n)).data},async delete(t){return(await e.delete(`/stock_movements/${t}`)).data},async getByStockId(t){return(await e.get(`/stock_movements?display=full&filter[id_stock]=[${t}]`)).data}},n=e=>{let t=new DOMParser().parseFromString(e,`text/xml`),n=[];return t.querySelectorAll(`stock_mvt`).forEach(e=>{n.push({id:parseInt(e.querySelector(`id`)?.textContent||`0`),id_product:parseInt(e.querySelector(`id_product`)?.textContent||`0`),id_product_attribute:parseInt(e.querySelector(`id_product_attribute`)?.textContent||`0`),id_warehouse:parseInt(e.querySelector(`id_warehouse`)?.textContent||`0`),id_currency:parseInt(e.querySelector(`id_currency`)?.textContent||`0`),management_type:e.querySelector(`management_type`)?.textContent||``,id_employee:parseInt(e.querySelector(`id_employee`)?.textContent||`1`),id_stock:parseInt(e.querySelector(`id_stock`)?.textContent||`0`),id_stock_mvt_reason:parseInt(e.querySelector(`id_stock_mvt_reason`)?.textContent||`11`),id_order:parseInt(e.querySelector(`id_order`)?.textContent||`0`),id_supply_order:parseInt(e.querySelector(`id_supply_order`)?.textContent||`0`),product_name:e.querySelector(`product_name`)?.textContent||``,ean13:e.querySelector(`ean13`)?.textContent||``,upc:e.querySelector(`upc`)?.textContent||``,reference:e.querySelector(`reference`)?.textContent||``,mpn:e.querySelector(`mpn`)?.textContent||``,physical_quantity:parseFloat(e.querySelector(`physical_quantity`)?.textContent||`0`),sign:parseInt(e.querySelector(`sign`)?.textContent||`1`),last_wa:parseFloat(e.querySelector(`last_wa`)?.textContent||`0`),current_wa:parseFloat(e.querySelector(`current_wa`)?.textContent||`0`),price_te:parseFloat(e.querySelector(`price_te`)?.textContent||`0`),date_add:e.querySelector(`date_add`)?.textContent||``})}),n},r={async getAll(){try{return n(await t.getAll())}catch(e){return console.error(`Erreur récupération mouvements de stock:`,e),[]}},async getById(e){try{return n(await t.getById(e))[0]}catch(t){console.error(`Erreur récupération mouvement ${e}:`,t);return}},async getByProductId(e){try{return(await this.getAll()).filter(t=>t.id_product===e)}catch(t){return console.error(`Erreur récupération mouvements produit ${e}:`,t),[]}},async createMouvement(e){try{let r=e.date_add||new Date().toISOString().slice(0,19).replace(`T`,` `),i=`<?xml version="1.0" encoding="UTF-8"?>
            <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
                <stock_mvt>
                    <id_product><![CDATA[${e.id_product}]]></id_product>
                    <id_product_attribute><![CDATA[${e.id_product_attribute}]]></id_product_attribute>
                    <id_stock><![CDATA[${e.id_stock}]]></id_stock>
                    <id_employee><![CDATA[${e.id_employee||1}]]></id_employee>
                    <id_stock_mvt_reason><![CDATA[${e.id_stock_mvt_reason||1}]]></id_stock_mvt_reason>
                    <physical_quantity><![CDATA[${e.physical_quantity}]]></physical_quantity>
                    <sign><![CDATA[${e.sign}]]></sign>
                    <price_te>0</price_te>
                    <date_add><![CDATA[${r}]]></date_add>
                </stock_mvt>
            </prestashop>`.trim(),a=n(await t.create(i))[0];return a&&e.date_add&&(await this.patch(a.id,e.date_add),a.date_add=e.date_add),a}catch(e){console.error(`Erreur création mouvement de stock:`,e);return}},async count(){try{return(await this.getAll()).length}catch{return 0}},async update(e,r){try{let i=r.date_add||new Date().toISOString().slice(0,19).replace(`T`,` `),a=`<?xml version="1.0" encoding="UTF-8"?>
            <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
                <stock_mvt>
                    <id><![CDATA[${e}]]></id>
                    ${r.id_product===void 0?``:`<id_product><![CDATA[${r.id_product}]]></id_product>`}
                    ${r.id_product_attribute===void 0?``:`<id_product_attribute><![CDATA[${r.id_product_attribute}]]></id_product_attribute>`}
                    ${r.id_stock===void 0?``:`<id_stock><![CDATA[${r.id_stock}]]></id_stock>`}
                    ${r.physical_quantity===void 0?``:`<physical_quantity><![CDATA[${r.physical_quantity}]]></physical_quantity>`}
                    ${r.sign===void 0?``:`<sign><![CDATA[${r.sign}]]></sign>`}
                    ${r.id_employee===void 0?``:`<id_employee><![CDATA[${r.id_employee}]]></id_employee>
                    <id_stock_mvt_reason><![CDATA[1]]></id_stock_mvt_reason>`}
                    ${r.id_stock_mvt_reason===void 0?``:`<id_stock_mvt_reason><![CDATA[${r.id_stock_mvt_reason}]]></id_stock_mvt_reason>`}
                    <date_add><![CDATA[${i}]]></date_add>
                </stock_mvt>
            </prestashop>`.trim();return n(await t.update(e,a))[0]}catch(t){console.error(`Erreur mise à jour mouvement ${e}:`,t);return}},async patch(e,r){try{let i=`<?xml version="1.0" encoding="UTF-8"?>
            <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
                <stock_mvt>
                    <id>${e}</id>
                    <date_add><![CDATA[${r}]]></date_add>
                </stock_mvt>
            </prestashop>`.trim();return n(await t.patch(e,i))[0]}catch(t){console.error(`Erreur patch mouvement ${e}:`,t);return}},async delete(e){try{await t.delete(e)}catch(t){throw console.error(`Erreur suppression mouvement ${e}:`,t),t}},async getByStockId(e){try{return n(await t.getByStockId(e))}catch(t){return console.error(`Erreur récupération mouvements pour stock ${e}:`,t),[]}}};export{r as t};
import{t as e}from"./client-CLiyNcGD.js";import{i as t}from"./index-Db4xQC51.js";var n={async getAll(){return(await e.get(`/categories?display=full&sort=[id_ASC]`)).data},async getById(t){return(await e.get(`/categories/${t}`)).data},async getByName(t){return(await e.get(`/categories/`,{params:{display:`full`,"filter[name]":t}})).data},async create(t){return(await e.post(`/categories`,t)).data},async update(t,n){return(await e.put(`/ categories / ${t}`,n)).data},async patch(t,n){return(await e.patch(`/ categories / ${t}`,n)).data},async delete(t){return(await e.delete(`/ categories / ${t}`)).data},async deleteMultiple(t){if(t.length!==2)throw Error(`Erreur: Exactement 2 IDs requis, ${t.length} reçu(s)`);return(await e.delete(`/ categories / [${t[0]}, ${t[1]}]`)).data}},r=e=>e==null?``:typeof e==`string`||typeof e==`number`||e.__cdata==null?String(e):String(e.__cdata),i=e=>{let t=r(e),n=Number(t);return Number.isNaN(n)?0:n},a=e=>{if(e==null)return``;if(typeof e==`string`)return e;if(e.__cdata!=null)return String(e.__cdata);let t=e.language;if(Array.isArray(t)){let e=t[0];return e?.__cdata==null?String(e??``):String(e.__cdata)}return t?.__cdata==null?String(t??``):String(t.__cdata)},o=(e,t)=>{let n=e?.[t];return n?(Array.isArray(n)?n:[n]).map(e=>i(e?.id??``)).filter(e=>e!==0):[]},s=e=>{let t=o(e?.associations?.categories,`category`),n=o(e?.associations?.products,`product`);return{id:i(e?.id),id_parent:i(e?.id_parent),level_depth:i(e?.level_depth),nb_products_recursive:i(e?.nb_products_recursive),active:i(e?.active),id_shop_default:i(e?.id_shop_default),is_root_category:i(e?.is_root_category),position:i(e?.position),date_add:r(e?.date_add),date_upd:r(e?.date_upd),name:a(e?.name),link_rewrite:a(e?.link_rewrite),description:a(e?.description),additional_description:a(e?.additional_description),meta_title:a(e?.meta_title),meta_description:a(e?.meta_description),meta_keywords:a(e?.meta_keywords),children_ids:t,product_ids:n}},c=e=>(Array.isArray(e)?e:[e]).map(s),l=e=>{let n=new t({ignoreAttributes:!1,ignoreDeclaration:!0,attributeNamePrefix:`_`,trimValues:!0,parseTagValue:!0,parseAttributeValue:!1,cdataPropName:`__cdata`}).parse(e),r=n?.prestashop?.categories?.category||n?.prestashop?.category,i=Array.isArray(r)?r[0]:r;return i?s(i):void 0},u=e=>{let n=new t({ignoreAttributes:!1,ignoreDeclaration:!0,attributeNamePrefix:`_`,trimValues:!0,parseTagValue:!0,parseAttributeValue:!1,cdataPropName:`__cdata`}).parse(e);return c(n?.prestashop?.categories?.category||n?.prestashop?.category||[])},d=()=>new Date().toISOString().slice(0,19).replace(`T`,` `),f={async create(e){if(await this.getByName(e.trim()))throw Error(`Un categorie avec ce libelle (`+e.trim()+`) existe deja`);let t=this.buildXml(e.trim());return l(await n.create(t))},async getByName(e){return u(await n.getByName(e.trim()))[0]},async getById(e){try{return l(await n.getById(String(e)))}catch(t){console.error(`Erreur lors de la récupération de la catégorie ${e}:`,t);return}},buildXml(e){e=e.trim();let t=d(),n=`<p>Desc `+e+` </p>`,r=`<p>Additional Desc `+e+` </p>`,i=`Meta title categorie `+e,a=`Meta desc categorie `+e,o=`Meta key categorie `+e;return`
        <?xml version="1.0" encoding="UTF-8"?>
            <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
                <category>
                    <id_parent>2</id_parent>
                    <active>1</active>
                    <id_shop_default>1</id_shop_default>
                    <is_root_category>0</is_root_category>

                    <date_add>${t}</date_add>
                    <date_upd>${t}</date_upd>
                    <name>
                        <language id="1"><![CDATA[${e}]]></language>
                    </name>
                    <link_rewrite>
                        <language id="1"><![CDATA[${e.toLowerCase()}]]></language>
                    </link_rewrite>
                    <description>
                        <language id="1"><![CDATA[${n}]]></language>
                    </description>
                    <additional_description>
                        <language id="1"><![CDATA[${r}]]></language>
                    </additional_description>
                    <meta_title>
                        <language id="1"><![CDATA[${i}]]></language>
                    </meta_title>
                    <meta_description>
                        <language id="1"><![CDATA[${a}]]></language>
                    </meta_description>
                    <meta_keywords>
                        <language id="1"><![CDATA[${o}]]></language>
                    </meta_keywords>
                </category>
            </prestashop>
        `.trim()},async getAll(){try{return u(await n.getAll())}catch(e){throw e}},async deleteMultiple(){let e=[];try{if((await this.getAll()).length>=2)return await n.deleteMultiple(e)}catch(e){throw e}},async count(){try{return(await this.getAll()).length}catch(e){throw e}}};export{n,f as t};
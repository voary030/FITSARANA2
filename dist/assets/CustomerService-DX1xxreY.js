import{n as e}from"./rolldown-runtime-DWdDZTNf.js";import{t}from"./client-CLiyNcGD.js";import{i as n}from"./index-Db4xQC51.js";import{t as r}from"./bcryptjs-DcqXwcks.js";var i=`customers`,a={async getAll(){return(await t.get(`/${i}?display=full`)).data},async getById(e){return(await t.get(`/${i}/${e}`)).data},async create(e){return(await t.post(`/${i}`,e)).data},async update(e,n){return(await t.put(`/${i}/${e}`,n)).data},async getByEmail(e){return(await t.get(`/${i}?filter[email]=${encodeURIComponent(e)}&display=full`)).data},async delete(e){return(await t.delete(`/${i}/${e}`)).data}},o=e=>e==null?``:typeof e==`string`||typeof e==`number`||e.__cdata==null?String(e):String(e.__cdata),s=e=>{let t=o(e),n=Number(t);return Number.isNaN(n)?0:n},c=(e,t)=>{let n=e?.[t];return n?(Array.isArray(n)?n:[n]).map(e=>s(e?.id??``)).filter(e=>e!==0):[]},l=e=>{let t=c(e?.associations?.groups,`group`);return{id:s(e?.id),id_default_group:s(e?.id_default_group),id_lang:s(e?.id_lang),newsletter_date_add:o(e?.newsletter_date_add),ip_registration_newsletter:o(e?.ip_registration_newsletter),last_passwd_gen:o(e?.last_passwd_gen),secure_key:o(e?.secure_key),deleted:s(e?.deleted),passwd:o(e?.passwd),lastname:o(e?.lastname),firstname:o(e?.firstname),email:o(e?.email),id_gender:s(e?.id_gender),birthday:o(e?.birthday),newsletter:s(e?.newsletter),optin:s(e?.optin),website:o(e?.website),company:o(e?.company),siret:o(e?.siret),ape:o(e?.ape),outstanding_allow_amount:s(e?.outstanding_allow_amount),show_public_prices:s(e?.show_public_prices),id_risk:s(e?.id_risk),max_payment_days:s(e?.max_payment_days),active:s(e?.active),note:o(e?.note),is_guest:s(e?.is_guest),id_shop:s(e?.id_shop),id_shop_group:s(e?.id_shop_group),date_add:o(e?.date_add),date_upd:o(e?.date_upd),reset_password_token:o(e?.reset_password_token),reset_password_validity:o(e?.reset_password_validity),group_ids:t}},u=e=>(Array.isArray(e)?e:[e]).map(l),d=e=>{let t=new n({ignoreAttributes:!1,ignoreDeclaration:!0,attributeNamePrefix:`_`,trimValues:!0,parseTagValue:!0,parseAttributeValue:!1,cdataPropName:`__cdata`}).parse(e),r=t?.prestashop?.customers?.customer||t?.prestashop?.customer,i=Array.isArray(r)?r[0]:r;return i?l(i):void 0},f=e=>{let t=new n({ignoreAttributes:!1,ignoreDeclaration:!0,attributeNamePrefix:`_`,trimValues:!0,parseTagValue:!0,parseAttributeValue:!1,cdataPropName:`__cdata`}).parse(e);return u(t?.prestashop?.customers?.customer||t?.prestashop?.customer||[])},p=e({CustomerService:()=>h}),m=()=>new Date().toISOString().slice(0,19).replace(`T`,` `),h={async getAll(){try{return f(await a.getAll())}catch(e){throw console.error(`Error fetching customers:`,e),e}},async getById(e){try{return d(await a.getById(e))}catch(t){throw console.error(`Error fetching customer ${e}:`,t),t}},async create(e){let t=this.buildXml(e);return d(await a.create(t))},async update(e,t){let n=this.buildXml(t,e);return d(await a.update(e,n))},async findByEmail(e){try{return f(await a.getByEmail(e)).find(t=>t.email.toLowerCase()===e.toLowerCase())}catch{return}},async login(e,t){try{let n=await this.findByEmail(e);return n?n.active===0?(console.error(`Client inactif`),null):await r.compare(t,n.passwd||``)?n:(console.error(`Mot de passe incorrect`),null):(console.error(`Client non trouvé`),null)}catch(e){return console.error(`Erreur lors de la connexion client:`,e),null}},async delete(e){await a.delete(e)},buildXml(e,t){let n=m();return`
        <?xml version="1.0" encoding="UTF-8"?>
        <prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
            <customer>
                ${t?`<id>${t}</id>`:``}
                <lastname><![CDATA[${e.lastname||``}]]></lastname>
                <firstname><![CDATA[${e.firstname||``}]]></firstname>
                <email><![CDATA[${e.email||``}]]></email>
                <passwd><![CDATA[${e.passwd||``}]]></passwd>
                <id_gender>${e.id_gender||1}</id_gender>
                <birthday><![CDATA[${e.birthday||`0000-00-00`}]]></birthday>
                <newsletter>${e.newsletter||0}</newsletter>
                <optin>${e.optin||0}</optin>
                <active>${e.active===void 0?1:e.active}</active>
                <id_default_group>${e.id_default_group||3}</id_default_group>
                <id_lang>${e.id_lang||1}</id_lang>
                <id_shop>${e.id_shop||1}</id_shop>
                <id_shop_group>${e.id_shop_group||1}</id_shop_group>
                <date_add>${n}</date_add>
                <date_upd>${n}</date_upd>
                <associations>
                    <groups>
                        ${(e.group_ids||[3]).map(e=>`<group><id>${e}</id></group>`).join(``)}
                    </groups>
                </associations>
            </customer>
        </prestashop>
        `.trim()}};export{p as n,h as t};
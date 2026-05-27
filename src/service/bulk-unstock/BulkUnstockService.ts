import { ProductService } from '@/service/product/ProductService'
import { CombinationService } from '@/service/combination/CombinationService'
import { StockAvailableService } from '@/service/stock_available/StockAvailableService'
import { CategoryService } from '@/service/category/CategoryService'
import type { Product } from '@/types/product'
import type { Combination } from '@/types/combination'
import type { StockAvailable } from '@/types/stock_available'

export interface BulkUnstockDetail {
    id_product: number
    product_name: string
    id_product_attribute: number
    attribute_name?: string
    stock_before: number
    quantity_requested: number
    quantity_removed: number
    stock_after: number
}


export interface BulkUnstockResult {
    category_id: number
    category_name: string
    quantity_requested: number
    total_theoretical: number
    total_removed: number
    details: BulkUnstockDetail[]
    timestamp: string
}

export interface BulkUnstockDetailAdd {
    id_product: number
    product_name: string
    id_product_attribute: number
    attribute_name?: string
    stock_before: number
    quantity_requested: number
    quantity_removed: number
    stock_after: number
}


export interface BulkUnstockResultAdd {
    category_id: number
    category_name: string
    quantity_requested: number
    total_theoretical: number
    total_removed: number
    details: BulkUnstockDetailAdd[]
    timestamp: string
}

export const BulkUnstockService = {
    /**
     * Récupère tous les produits d'une catégorie (y compris les sous-catégories)
     */
    async getProductsByCategory(categoryId: number): Promise<Product[]> {
        try {
            const products = await ProductService.getAll()
            const categoryProducts = products.filter(p => p.id_category_default === categoryId)
            return categoryProducts
        } catch (error) {
            console.error(`Erreur lors de la récupération des produits de la catégorie ${categoryId}:`, error)
            return []
        }
    },

    /**
     * Récupère les déclinaisons d'un produit
     */
    async getCombinationsByProduct(productId: number): Promise<Combination[]> {
        try {
            const combinations = await CombinationService.getAll()
            return combinations.filter(c => c.id_product === productId)
        } catch (error) {
            console.error(`Erreur lors de la récupération des déclinaisons du produit ${productId}:`, error)
            return []
        }
    },

    /**
     * Effectue le déstockage en masse pour une catégorie
     */
    async performBulkUnstock(
        categoryId: number,
        categoryName: string,
        quantityToRemove: number,
    // async performBulkUnstock(
    //     categoryId: number,
    //     categoryName: string,
    //     categoryIdAdd: number,
    //     categoryNameAdd: string,
    //     quantityToRemove: number,
    //     quantityToAdd: number
    ): Promise<BulkUnstockResult> {
        const result: BulkUnstockResult = {
            category_id: categoryId,
            category_name: categoryName,
            quantity_requested: quantityToRemove,
            total_theoretical: 0,
            total_removed: 0,
            details: [],
            timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }

        try {
            // Récupérer tous les produits de la catégorie
            const products = await this.getProductsByCategory(categoryId)

            // Calculer le nombre total d'articles (produits + déclinaisons)
            let totalItems = 0
            for (const product of products) {
                const combinations = await this.getCombinationsByProduct(product.id)
                if (combinations.length > 0) {
                    totalItems += combinations.length
                } else {
                    totalItems += 1 // Produit principal
                }
            }
            result.total_theoretical = totalItems * quantityToRemove

            // Traiter chaque produit
            for (const product of products) {
                // Récupérer les déclinaisons
                const combinations = await this.getCombinationsByProduct(product.id)

                // Si le produit a des déclinaisons, traiter chacune
                if (combinations.length > 0) {
                    for (const combination of combinations) {
                        await this._unstockCombination(
                            product,
                            combination,
                            quantityToRemove,
                            result
                        )
                    }
                } else {
                    // Sinon traiter le produit principal (id_product_attribute = 0)
                    await this._unstockProduct(
                        product,
                        quantityToRemove,
                        result
                    )
                }
            }

            return result
        } catch (error) {
            console.error('Erreur lors du déstockage en masse:', error)
            return result
        }
    },

    async performBulkAdd(
        categoryIdAdd: number,
        categoryNameAdd: string,
        quantityToAdd: number,
        limite: number

    ): Promise<BulkUnstockResultAdd> {
        const result: BulkUnstockResultAdd = {
            category_id: categoryIdAdd,
            category_name: categoryNameAdd,
            quantity_requested: quantityToAdd,
            total_theoretical: 0,
            total_removed: 0,
            details: [],
            timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }

        try {
            // Récupérer tous les produits de la catégorie
            const products = await this.getProductsByCategory(categoryIdAdd)

            // Calculer le nombre total d'articles (produits + déclinaisons)
            let totalItems = 0
            for (const product of products) {
                const combinations = await this.getCombinationsByProduct(product.id)
                if (combinations.length > 0) {
                    totalItems += combinations.length
                } else {
                    totalItems += 1 // Produit principal
                }
            }
            result.total_theoretical = totalItems * quantityToAdd

            // Traiter chaque produit
            for (const product of products) {
                // Récupérer les déclinaisons
                const combinations = await this.getCombinationsByProduct(product.id)

                // Si le produit a des déclinaisons, traiter chacune
                if (combinations.length > 0) {
                    for (const combination of combinations) {
                        await this._ajoutCombination(
                            product,
                            combination,
                            quantityToAdd,
                            result,
                            limite
                        )
                    }
                } else {
                    // Sinon traiter le produit principal (id_product_attribute = 0)
                    await this._ajoutProduct(
                        product,
                        quantityToAdd,
                        result,
                        limite
                    )
                }
            }

            return result
        } catch (error) {
            console.error('Erreur lors du déstockage en masse:', error)
            return result
        }
    },

    

    /**
     * Retire le stock d'un produit principal
     */
    async _unstockProduct(
        product: Product,
        quantityToRemove: number,
        result: BulkUnstockResult
    ): Promise<void> {
        try {
            // Récupérer le stock disponible
            const stockAvailable = await StockAvailableService.getByProductId(product.id, 0)
            if (!stockAvailable) {
                return
            }

            const currentStock = stockAvailable.quantity
            const quantityRemoved = Math.min(currentStock, quantityToRemove)
            const newStock = Math.max(0, currentStock - quantityToRemove)

            // Enregistrer le détail
            result.details.push({
                id_product: product.id,
                product_name: product.name,
                id_product_attribute: 0,
                attribute_name: undefined,
                stock_before: currentStock,
                quantity_requested: quantityToRemove,
                quantity_removed: quantityRemoved,
                stock_after: newStock
            })

            // Mettre à jour le stock
            await StockAvailableService.updateStock(product.id, 0, newStock)

            // Comptabiliser la quantité retirée
            result.total_removed += quantityRemoved
        } catch (error) {
            console.error(`Erreur lors du déstockage du produit ${product.id}:`, error)
        }
    },

    /**
     * Retire le stock d'une déclinaison
     */
    async _unstockCombination(
        product: Product,
        combination: Combination,
        quantityToRemove: number,
        result: BulkUnstockResult
    ): Promise<void> {
        try {
            // Récupérer le stock disponible pour la déclinaison
            const stockAvailable = await StockAvailableService.getByProductId(
                product.id,
                combination.id
            )
            if (!stockAvailable) {
                return
            }

            const currentStock = stockAvailable.quantity
            const quantityRemoved = Math.min(currentStock, quantityToRemove)
            const newStock = Math.max(0, currentStock - quantityToRemove)

            // Récupérer le nom des attributs (utiliser reference ou un simple nom)
            const attributeName = combination.reference || `Variante ${combination.id}`

            // Enregistrer le détail
            result.details.push({
                id_product: product.id,
                product_name: product.name,
                id_product_attribute: combination.id,
                attribute_name: attributeName,
                stock_before: currentStock,
                quantity_requested: quantityToRemove,
                quantity_removed: quantityRemoved,
                stock_after: newStock
            })

            // Mettre à jour le stock
            await StockAvailableService.updateStock(product.id, combination.id, newStock)

            // Comptabiliser la quantité retirée
            result.total_removed += quantityRemoved
        } catch (error) {
            console.error(
                `Erreur lors du déstockage de la déclinaison ${combination.id} du produit ${product.id}:`,
                error
            )
        }
    },



        async _ajoutProduct(
        product: Product,
        quantityToRemove: number,
        result: BulkUnstockResultAdd,
        limite:number
    ): Promise<void> {
        try {
            // Récupérer le stock disponible
            const stockAvailable = await StockAvailableService.getByProductId(product.id, 0)
            if (!stockAvailable) {
                return
            }

            const currentStock = stockAvailable.quantity
            const quantityRemoved = Math.min((limite - currentStock), quantityToRemove)
            var newStock = 0;


            if((currentStock + quantityToRemove) > limite){
                 newStock = currentStock + quantityRemoved
            }
            if ((currentStock + quantityToRemove) == limite) {
                newStock = limite
            }
            else  newStock = (currentStock + quantityRemoved)

            // const newStock = Math.max(limite, currentStock + quantityToRemove)

            // Enregistrer le détail
            result.details.push({
                id_product: product.id,
                product_name: product.name,
                id_product_attribute: 0,
                attribute_name: undefined,
                stock_before: currentStock,
                quantity_requested: quantityToRemove,
                quantity_removed: quantityRemoved,
                stock_after: newStock
            })

            // Mettre à jour le stock
            await StockAvailableService.updateStock(product.id, 0, newStock)

            // Comptabiliser la quantité retirée
            result.total_removed += quantityRemoved
        } catch (error) {
            console.error(`Erreur lors du déstockage du produit ${product.id}:`, error)
        }
    },


    // AJOUTE
        async _ajoutCombination(
        product: Product,
        combination: Combination,
        quantityToRemove: number,
        result: BulkUnstockResultAdd,
        limite:number
    ): Promise<void> {
        try {
            // Récupérer le stock disponible pour la déclinaison
            const stockAvailable = await StockAvailableService.getByProductId(
                product.id,
                combination.id
            )
            if (!stockAvailable) {
                return
            }

            const currentStock = stockAvailable.quantity
            const quantityRemoved = Math.min((limite - currentStock), quantityToRemove)
            var newStock = 0;

            if((currentStock + quantityToRemove) > limite){
                 newStock = currentStock + quantityRemoved
            }
            if ((currentStock + quantityToRemove) == limite) {
                newStock = limite
            }
            else  newStock = (currentStock + quantityRemoved)

            // Récupérer le nom des attributs (utiliser reference ou un simple nom)
            const attributeName = combination.reference || `Variante ${combination.id}`

            // Enregistrer le détail
            result.details.push({
                id_product: product.id,
                product_name: product.name,
                id_product_attribute: combination.id,
                attribute_name: attributeName,
                stock_before: currentStock,
                quantity_requested: quantityToRemove,
                quantity_removed: quantityRemoved,
                stock_after: newStock
            })

            // Mettre à jour le stock
            await StockAvailableService.updateStock(product.id, combination.id, newStock)

            // Comptabiliser la quantité retirée
            result.total_removed += quantityRemoved
        } catch (error) {
            console.error(
                `Erreur lors du déstockage de la déclinaison ${combination.id} du produit ${product.id}:`,
                error
            )
        }
    }
}

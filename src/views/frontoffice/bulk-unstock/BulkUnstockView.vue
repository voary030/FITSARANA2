<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { CategoryService } from '@/service/category/CategoryService'
import { BulkUnstockService, type BulkUnstockResult } from '@/service/bulk-unstock/BulkUnstockService'
import type { Category } from '@/types/category'

const categories = ref<Category[]>([])
const selectedCategoryId = ref<number | null>(null)
const selectedCategoryIdAdd = ref<number | null>(null)
const quantityToRemove = ref<number | null>(null)
const quantityToAdd = ref<number | null>(null)
const limite = ref<number | null>(null)
const loading = ref(false)
const processingResult = ref<BulkUnstockResult | null>(null)
const processingResultAdd = ref<BulkUnstockResult | null>(null)
const error = ref<string | null>(null)

const fetchCategories = async () => {
    try {
        const allCategories = await CategoryService.getAll()
        // Filtrer les catégories (excluire la catégorie racine si nécessaire)
        categories.value = allCategories.filter(c => c.id !== 1) // 1 est généralement la racine
    } catch (err) {
        console.error('Erreur lors de la récupération des catégories:', err)
        error.value = 'Impossible de charger les catégories'
    }
}

const handleSubmit = async () => {
    error.value = null

    if (!selectedCategoryId.value) {
        error.value = 'Veuillez sélectionner une catégorie'
        return
    }

    if (quantityToRemove.value === null || quantityToRemove.value < 0 ) {
        error.value = 'Veuillez entrer une quantité valide'
        return
    }

    if (quantityToRemove.value === 0) {
        error.value = 'La quantité doit être supérieure à 0'
        return
    }

    loading.value = true
    try {
        const selectedCategory = categories.value.find(c => c.id === selectedCategoryId.value)
        const selectedCategoryAdd = categories.value.find(c => c.id === selectedCategoryIdAdd.value)
        if (!selectedCategory) {
            error.value = 'Catégorie non trouvée'
            return
        }

        const result2 = await BulkUnstockService.performBulkAdd(
            selectedCategoryIdAdd.value,
            selectedCategoryAdd.name,
            Math.floor(quantityToAdd.value),
            Math.floor(limite.value) 
        )

        const result = await BulkUnstockService.performBulkUnstock(
            selectedCategoryId.value,
            selectedCategory.name,
            Math.floor(quantityToRemove.value)
        )
        


        // const result = await BulkUnstockService.performBulkUnstock(
        //     selectedCategoryId.value,
        //     selectedCategory.name,
        //     selectedCategoryIdAdd.value,
        //     selectedCategoryAdd.name,
        //     Math.floor(quantityToRemove.value),
        //     Math.floor(quantityToAdd.value)
        // )

        processingResultAdd.value = result2
        processingResult.value = result
    } catch (err) {
        console.error('Erreur lors du déstockage:', err)
        error.value = 'Une erreur est survenue lors du déstockage'
    } finally {
        loading.value = false
    }
}

const resetForm = () => {
    selectedCategoryId.value = null
    selectedCategoryIdAdd.value = null
    quantityToRemove.value = null
    quantityToAdd.value = null
    processingResult.value = null
    error.value = null
}

onMounted(() => {
    fetchCategories()
})
</script>

<template>
    <div class="bulk-unstock-container">
        <!-- Formulaire de déstockage -->
        <div v-if="!processingResult" class="form-section">
            <form @submit.prevent="handleSubmit" class="unstock-form">
                <h1>ADD STOCK</h1>
                <!-- Sélection de la catégorie -->
                <div class="form-group">
                    <label for="category-select">Catégorie *</label>
                    <select id="category-select" v-model.number="selectedCategoryIdAdd" class="form-control"
                        :disabled="loading" required>
                        <option :value="null">-- Sélectionner une catégorie --</option>
                        <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                            {{ cat.name }}
                        </option>
                    </select>
                </div>

                <!-- Quantité à retirer -->
                <div class="form-group">
                    <label for="quantity-input">Quantité à Ajouter *</label>
                    <input id="quantity-input" v-model.number="quantityToAdd" type="number" class="form-control"
                        min="0" step="1" :disabled="loading" placeholder="Entrez la quantité" required />
                </div>
                <div class="form-group">
                    <label for="quantity-input">Limites</label>
                    <input id="quantity-input" v-model.number="limite" type="number" class="form-control"
                        min="0" step="1" :disabled="loading" placeholder="Entrez la limite" required />
                </div>

                <h1>REMOVE STOCK</h1>
                <!-- Sélection de la catégorie -->
                <div class="form-group">
                    <label for="category-select">Catégorie *</label>
                    <select id="category-select" v-model.number="selectedCategoryId" class="form-control"
                        :disabled="loading" required>
                        <option :value="null">-- Sélectionner une catégorie --</option>
                        <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                            {{ cat.name }}
                        </option>
                    </select>
                </div>

                <!-- Quantité à retirer -->
                <div class="form-group">
                    <label for="quantity-input">Quantité à retirer *</label>
                    <input id="quantity-input" v-model.number="quantityToRemove" type="number" class="form-control"
                        min="0" step="1" :disabled="loading" placeholder="Entrez la quantité" required />
                </div>

                <!-- Messages d'erreur -->
                <div v-if="error" class="alert alert-danger">
                    {{ error }}
                </div>

                <!-- Boutons -->
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary"
                        :disabled="loading">
                        <span v-if="!loading">Valider</span>
                        <span v-else>Traitement en cours...</span>
                    </button>
                </div>
            </form>
        </div>

        <!-- Page de résumé -->
        <div v-else class="summary-section">
            <h1>Résumé du Ajout</h1>

            <!-- Indicateurs -->
            <div class="indicators">
                <div class="indicator-card">
                    <div class="indicator-label">Catégorie</div>
                    <div class="indicator-value">{{ processingResultAdd.category_name }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Nombre de produits</div>
                    <div class="indicator-value">{{ processingResultAdd.details.length }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Quantité demandée</div>
                    <div class="indicator-value">{{ processingResultAdd.quantity_requested }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Total théorique</div>
                    <div class="indicator-value">{{ processingResultAdd.total_theoretical }}</div>
                </div>

                <div class="indicator-card highlight">
                    <div class="indicator-label">Total réellement Ajouter</div>
                    <div class="indicator-value">{{ processingResultAdd.total_removed }}</div>
                </div>
            </div>

            <!-- Tableau des détails -->
            <div class="details-section">
                <h2>Détail du Ajout</h2>
                <table class="details-table">
                    <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Déclinaison</th>
                            <th class="text-right">Stock avant</th>
                            <th class="text-right">Quantité demandée</th>
                            <th class="text-right">Quantité Ajouter</th>
                            <th class="text-right">Stock après</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(detail, idx) in processingResultAdd.details" :key="idx">
                            <td>{{ detail.product_name }}</td>
                            <td>
                                <span v-if="detail.attribute_name" class="badge badge-info">
                                    {{ detail.attribute_name }}
                                </span>
                                <span v-else class="text-muted">Principal</span>
                            </td>
                            <td class="text-right">{{ detail.stock_before }}</td>
                            <td class="text-right">{{ detail.quantity_requested }}</td>
                            <td class="text-right font-weight-bold">{{ detail.quantity_removed }}</td>
                            <td class="text-right">{{ detail.stock_after }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h1>Résumé du déstockage</h1>

            <!-- Indicateurs -->
            <div class="indicators">
                <div class="indicator-card">
                    <div class="indicator-label">Catégorie</div>
                    <div class="indicator-value">{{ processingResult.category_name }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Nombre de produits</div>
                    <div class="indicator-value">{{ processingResult.details.length }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Quantité demandée</div>
                    <div class="indicator-value">{{ processingResult.quantity_requested }}</div>
                </div>

                <div class="indicator-card">
                    <div class="indicator-label">Total théorique</div>
                    <div class="indicator-value">{{ processingResult.total_theoretical }}</div>
                </div>

                <div class="indicator-card highlight">
                    <div class="indicator-label">Total réellement retiré</div>
                    <div class="indicator-value">{{ processingResult.total_removed }}</div>
                </div>
            </div>

            <!-- Tableau des détails -->
            <div class="details-section">
                <h2>Détail du déstockage</h2>
                <table class="details-table">
                    <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Déclinaison</th>
                            <th class="text-right">Stock avant</th>
                            <th class="text-right">Quantité demandée</th>
                            <th class="text-right">Quantité retirée</th>
                            <th class="text-right">Stock après</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(detail, idx) in processingResult.details" :key="idx">
                            <td>{{ detail.product_name }}</td>
                            <td>
                                <span v-if="detail.attribute_name" class="badge badge-info">
                                    {{ detail.attribute_name }}
                                </span>
                                <span v-else class="text-muted">Principal</span>
                            </td>
                            <td class="text-right">{{ detail.stock_before }}</td>
                            <td class="text-right">{{ detail.quantity_requested }}</td>
                            <td class="text-right font-weight-bold">{{ detail.quantity_removed }}</td>
                            <td class="text-right">{{ detail.stock_after }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            

            <!-- Bouton de retour -->
            <div class="form-actions">
                <button @click="resetForm" class="btn btn-primary">
                    Nouveau déstockage
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.bulk-unstock-container {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

h1 {
    margin-bottom: 2rem;
    color: #333;
    font-size: 1.75rem;
}

h2 {
    margin-bottom: 1rem;
    color: #555;
    font-size: 1.25rem;
    margin-top: 2rem;
}

/* Formulaire */
.form-section {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.unstock-form {
    max-width: 500px;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
}

.form-control {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.2s;
}

.form-control:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
}

.form-control:disabled {
    background-color: #f5f5f5;
    color: #999;
    cursor: not-allowed;
}

/* Messages d'alerte */
.alert {
    padding: 0.75rem 1rem;
    border-radius: 4px;
    margin-bottom: 1rem;
}

.alert-danger {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

/* Boutons */
.form-actions {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
}

.btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-primary {
    background-color: #007bff;
    color: white;
}

.btn-primary:hover:not(:disabled) {
    background-color: #0056b3;
    box-shadow: 0 2px 8px rgba(0, 86, 179, 0.3);
}

.btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

/* Indicateurs */
.indicators {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.indicator-card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border-left: 4px solid #007bff;
}

.indicator-card.highlight {
    border-left-color: #28a745;
    background: #f0fdf4;
}

.indicator-label {
    font-size: 0.875rem;
    color: #666;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.indicator-value {
    font-size: 1.75rem;
    font-weight: bold;
    color: #333;
}

.indicator-card.highlight .indicator-value {
    color: #28a745;
}

/* Tableau des détails */
.details-section {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow-x: auto;
}

.details-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
}

.details-table thead {
    background-color: #f8f9fa;
    border-bottom: 2px solid #dee2e6;
}

.details-table th {
    padding: 0.75rem;
    text-align: left;
    font-weight: 600;
    color: #333;
    border: 1px solid #dee2e6;
}

.details-table th.text-right {
    text-align: right;
}

.details-table td {
    padding: 0.75rem;
    border-bottom: 1px solid #dee2e6;
}

.details-table td.text-right {
    text-align: right;
}

.details-table tr:hover {
    background-color: #f8f9fa;
}

.badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.875rem;
    font-weight: 500;
}

.badge-info {
    background-color: #e7f3ff;
    color: #004085;
}

.text-muted {
    color: #999;
}

.font-weight-bold {
    font-weight: 600;
}

/* Summary section */
.summary-section {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>

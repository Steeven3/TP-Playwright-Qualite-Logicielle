import { test, expect } from "@playwright/test";

// Définition des constantes pour améliorer la lisibilité et la maintenabilité
const TODO_APP_URL = "https://demo.playwright.dev/todomvc/#/";

test("Ajout et suppression de multiples tâches", async ({ page }) => {
  // --- 1. Ouvrir la page TodoMVC ---
  await page.goto(TODO_APP_URL);

  const INPUT_FIELD = page.getByPlaceholder("What needs to be done?");

  // --- 2. Ajouter deux tâches ---
  const TASK_BREAD = "Acheter du pain";
  const TASK_RUN = "Aller courir";

  // Ajouter la première tâche
  await INPUT_FIELD.fill(TASK_BREAD);
  await INPUT_FIELD.press("Enter");

  // Ajouter la deuxième tâche
  await INPUT_FIELD.fill(TASK_RUN);
  await INPUT_FIELD.press("Enter");

  // Assertion intermédiaire : Vérifier que les deux tâches sont visibles et que la liste contient 2 éléments
  await expect(page.getByText(TASK_BREAD)).toBeVisible();
  await expect(page.getByText(TASK_RUN)).toBeVisible();
  await expect(page.locator(".todo-list li")).toHaveCount(2);

  // --- 3. Supprimer la tâche "Acheter du pain" ---

  // Pour supprimer, nous devons :
  // a) localiser l'élément de la tâche à supprimer
  // b) effectuer un survol (.hover()) pour afficher le bouton 'Delete'
  // c) cliquer sur le bouton 'Delete' (qui a la classe '.destroy')

  await page.getByText(TASK_BREAD).hover();
  await page
    .locator(".todo-list li", { hasText: TASK_BREAD })
    .locator(".destroy")
    .click();

  // --- 4. Vérifier les assertions finales ---

  // Vérification 1 : "Aller courir" est toujours visible
  await expect(page.getByText(TASK_RUN)).toBeVisible();

  // Vérification 2 : "Acheter du pain" a disparu
  await expect(page.getByText(TASK_BREAD)).toBeHidden();

  // Vérification 3 (la plus robuste) : La liste ne contient plus qu'un seul élément.
  await expect(page.locator(".todo-list li")).toHaveCount(1);
});

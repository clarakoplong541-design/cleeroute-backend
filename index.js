const express = require('express');
const app = express();

app.use(express.json());

/**
 * @swagger
 * /routes:
 *   get:
 *     summary: Retourne tous les trajets disponibles
 *     responses:
 *       200:
 *         description: Liste des trajets
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   from:
 *                     type: string
 *                     example: Yaoundé
 *                   to:
 *                     type: string
 *                     example: Douala
 */

// Route principale
app.get('/', (req, res) => {
  res.send('Serveur CleeRoute fonctionne 🚀');
});

// Nouvelle route API
app.get('/routes', (req, res) => {
  res.json([
    { id: 1, from: "Yaoundé", to: "Douala" },
    { id: 2, from: "Bafoussam", to: "Bamenda" }
  ]);
});

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API CleeRoute",
      version: "1.0.0",
      description: "Documentation de mon API CleeRoute"
    },
  },
  apis: ["./index.js"], // on va documenter ce fichier
};

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');



const swaggerSpec = swaggerJsdoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});
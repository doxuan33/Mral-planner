const PDFDocument = require('pdfkit');
const fs = require('fs');

const generatePDF = (mealPlans) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const buffers = [];

    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.on('error', reject);

    doc.fontSize(20).text('Meal Plan', { align: 'center' });
    mealPlans.forEach(plan => {
      doc.fontSize(14).text(`Date: ${plan.date} - ${plan.meal_type}`);
      doc.text(`Recipe: ${plan.recipe_name}`);
      doc.text(`Calories: ${plan.total_calories}`);
      doc.moveDown();
    });

    doc.end();
  });
};

module.exports = { generatePDF };
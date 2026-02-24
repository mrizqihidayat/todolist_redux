describe('Todo App E2E Testing', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173'); 
  });

  it('1. Memuat halaman utama dan menampilkan data dari API', () => {
    cy.url().should('include', 'localhost');

    cy.get('img[alt="Logo"]').should('be.visible');
    
    cy.get('input[placeholder="Tambah tugas baru"]').should('be.visible');
    
    cy.get('.lucide-trash-2').should('have.length.greaterThan', 0);
  });

  it('2. Bisa menambah todo baru', () => {
    const newTodo = 'Belajar Testing Cypress E2E';
    
    cy.get('input[placeholder="Tambah tugas baru"]').type(newTodo);
    cy.contains('button', 'Tambah').click();
    
    cy.contains(newTodo).should('be.visible');
  });

  it('3. Bisa mengubah status todo menjadi selesai', () => {
    cy.get('.lucide-circle').first().click();
    
    cy.get('.line-through').should('exist');
  });

  it('4. Bisa menghapus todo', () => {
    cy.get('.lucide-trash-2').then(($buttons) => {
      const initialCount = $buttons.length;
      
      cy.get('.lucide-trash-2').first().click();
      
      cy.get('.lucide-trash-2').should('have.length', initialCount - 1);
    });
  });
});
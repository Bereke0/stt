// AI Mentor Functions
function improvePitch() {
  const input = document.getElementById('mentor-input');
  if (!input) return;
  
  const text = input.value;
  const result = document.getElementById('ai-result');
  const aiText = document.getElementById('ai-text');
  
  if (!text.trim()) {
    showNotification('⚠️ Введите текст для анализа', '#ff6b6b');
    return;
  }

  result.style.display = 'none';
  setTimeout(() => {
    result.style.display = 'block';
    result.style.animation = 'fadeIn 0.3s ease';
    aiText.innerHTML = `
      <p><strong>✨ Улучшенная версия:</strong></p>
      <p style="margin-top: 12px; line-height: 1.7;">${text.slice(0, 150)}... <em style="color: var(--accent);">[AI переформулировал текст, сделав его более убедительным и структурированным]</em></p>
      <p style="margin-top: 20px; color: var(--text-muted);"><strong>💡 Рекомендации:</strong></p>
      <ul style="margin-top: 8px; color: var(--text-muted); line-height: 1.8;">
        <li>• Добавьте конкретные метрики и цифры (рост, экономия, эффективность)</li>
        <li>• Четче сформулируйте проблему и её масштаб</li>
        <li>• Опишите уникальность вашего решения</li>
        <li>• Укажите целевую аудиторию и размер рынка</li>
      </ul>
    `;
  }, 500);
}

function generateStructure() {
  const result = document.getElementById('ai-result');
  const aiText = document.getElementById('ai-text');
  
  if (!result || !aiText) return;
  
  result.style.display = 'block';
  result.style.animation = 'fadeIn 0.3s ease';
  aiText.innerHTML = `
    <p><strong>📋 Рекомендуемая структура проекта:</strong></p>
    <ol style="margin-top: 16px; color: var(--text); line-height: 2; font-size: 15px;">
      <li><strong>1. Проблема</strong> — какую боль решаете, насколько она актуальна</li>
      <li><strong>2. Решение</strong> — как ваш продукт помогает, ключевые функции</li>
      <li><strong>3. Команда</strong> — кто работает над проектом, экспертиза</li>
      <li><strong>4. Рынок</strong> — размер аудитории, потенциал роста</li>
      <li><strong>5. Бизнес-модель</strong> — как планируете зарабатывать</li>
      <li><strong>6. Конкуренты</strong> — чем отличаетесь от существующих решений</li>
      <li><strong>7. Дорожная карта</strong> — план развития на 6-12 месяцев</li>
    </ol>
    <p style="margin-top: 16px; padding: 12px; background: rgba(196,255,97,0.1); border-radius: 8px; color: var(--text-muted);">
      <strong>💡 Совет:</strong> Используйте эту структуру как основу для презентации и заявок на конкурсы.
    </p>
  `;
}

function analyzePitch() {
  const input = document.getElementById('mentor-input');
  if (!input) return;
  
  const text = input.value;
  const result = document.getElementById('ai-result');
  const aiText = document.getElementById('ai-text');
  
  if (!text.trim()) {
    showNotification('⚠️ Введите текст для анализа', '#ff6b6b');
    return;
  }

  result.style.display = 'block';
  result.style.animation = 'fadeIn 0.3s ease';
  aiText.innerHTML = `
    <p><strong>🔍 Анализ вашего проекта:</strong></p>
    <div style="margin-top: 20px;">
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span>Четкость проблемы:</span>
          <span style="color: var(--accent); font-weight: 700;">85%</span>
        </div>
        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
          <div style="width: 85%; height: 100%; background: var(--accent);"></div>
        </div>
      </div>
      
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span>Описание решения:</span>
          <span style="color: var(--accent); font-weight: 700;">78%</span>
        </div>
        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
          <div style="width: 78%; height: 100%; background: var(--accent);"></div>
        </div>
      </div>
      
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span>Бизнес-модель:</span>
          <span style="color: #ff6b6b; font-weight: 700;">45%</span>
        </div>
        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
          <div style="width: 45%; height: 100%; background: #ff6b6b;"></div>
        </div>
      </div>
      
      <div style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span>Уникальность:</span>
          <span style="color: var(--accent); font-weight: 700;">92%</span>
        </div>
        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
          <div style="width: 92%; height: 100%; background: var(--accent);"></div>
        </div>
      </div>
    </div>
    
    <div style="margin-top: 20px; padding: 16px; background: rgba(255,107,107,0.1); border: 1px solid rgba(255,107,107,0.3); border-radius: 12px;">
      <p style="color: #ff6b6b; font-weight: 600; margin-bottom: 8px;">⚠️ Требует улучшения:</p>
      <p style="color: var(--text-muted); font-size: 14px;">
        Добавьте больше деталей о монетизации, потенциальном доходе и конкурентных преимуществах. Опишите, как будете привлекать клиентов.
      </p>
    </div>
    
    <div style="margin-top: 12px; padding: 16px; background: rgba(196,255,97,0.1); border: 1px solid rgba(196,255,97,0.3); border-radius: 12px;">
      <p style="color: var(--accent); font-weight: 600; margin-bottom: 8px;">✅ Сильные стороны:</p>
      <p style="color: var(--text-muted); font-size: 14px;">
        Отличная уникальность и хорошая формулировка проблемы. Проект выделяется на фоне конкурентов.
      </p>
    </div>
  `;
}

// Filter Functions
function clearFilters() {
  const searchContests = document.getElementById('search-contests');
  const filterType = document.getElementById('filter-type');
  
  if (searchContests) searchContests.value = '';
  if (filterType) filterType.value = '';
  
  // Show all cards
  const cards = document.querySelectorAll('#contests-grid .card');
  cards.forEach(card => card.style.display = 'block');
  
  showNotification('✓ Фильтры очищены');
}

// Create Project
function createProject() {
  showNotification('✓ Проект успешно создан!');
  setTimeout(() => {
    window.location.href = 'projects.html';
  }, 1500);
}

// Notification System
function showNotification(message, bgColor = 'var(--accent)') {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${bgColor};
    color: ${bgColor === 'var(--accent)' ? '#000' : '#fff'};
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  `;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 2000);
}

// Search and Filter Functionality
document.addEventListener('DOMContentLoaded', () => {
  const searchContests = document.getElementById('search-contests');
  const searchProjects = document.getElementById('search-projects');
  const filterType = document.getElementById('filter-type');
  
  // Search contests
  if (searchContests) {
    searchContests.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('#contests-grid .card');
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'block' : 'none';
      });
    });
  }
  
  // Filter by type
  if (filterType) {
    filterType.addEventListener('change', (e) => {
      const type = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('#contests-grid .card');
      cards.forEach(card => {
        const cardType = card.querySelector('.tag').textContent.toLowerCase();
        if (!type || cardType.includes(type)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
  
  // Search projects
  if (searchProjects) {
    searchProjects.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('.cards-grid .card');
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'block' : 'none';
      });
    });
  }

  // Add hover animations to cards
  document.querySelectorAll('.card, .feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-6px)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
});

// Add smooth page transitions
document.querySelectorAll('a').forEach(link => {
  if (!link.href.includes('#') && !link.getAttribute('onclick')) {
    link.addEventListener('click', (e) => {
      if (link.href.includes('.html')) {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.15s ease';
        setTimeout(() => {
          window.location.href = link.href;
        }, 150);
      }
    });
  }
});

// Restore opacity on page load
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.15s ease';
});
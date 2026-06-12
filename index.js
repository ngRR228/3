// =====================
// Мини-игра: Битва героя с монстром
// =====================

const hero = {
    name: "Герой",
    health: 100,
    attack: 15,
    defense: false,
    potionUsed: false
};

const enemy = {
    name: "Орк",
    health: 90,
    attack: 12
};

// Функция отображения полоски здоровья
function healthBar(health) {
    const maxHealth = 100;
    const bars = Math.max(0, Math.round(health / 10));

    return "[" + "|".repeat(bars) + ".".repeat(10 - bars) + "]";
}

// Вывод состояния боя
function renderBattleStatus(hero, enemy) {
    console.log("\n==============================");
    console.log(`${hero.name}: ${hero.health} HP ${healthBar(hero.health)}`);
    console.log(`${enemy.name}: ${enemy.health} HP ${healthBar(enemy.health)}`);
    console.log("==============================\n");
}

// Атака со случайностью
function attack(attacker, defender) {

    // Шанс промаха 10%
    if (Math.random() < 0.1) {
        console.log(`${attacker.name} промахнулся!`);
        return;
    }

    let damage =
        Math.floor(Math.random() * 5) +
        (attacker.attack - 2);

    // Критический удар 20%
    if (Math.random() < 0.2) {
        damage = Math.floor(damage * 2);
        console.log("КРИТИЧЕСКИЙ УДАР!");
    }

    // Если герой защищался
    if (defender.defense) {
        damage = Math.floor(damage / 2);
        defender.defense = false;
        console.log(`${defender.name} защищается и получает уменьшенный урон!`);
    }

    defender.health -= damage;

    console.log(
        `${attacker.name} атакует ${defender.name} и наносит ${damage} урона.`
    );

    if (defender.health < 0) {
        defender.health = 0;
    }

    console.log(
        `У ${defender.name} осталось ${defender.health} здоровья.`
    );
}

// Основной цикл игры
while (hero.health > 0 && enemy.health > 0) {

    renderBattleStatus(hero, enemy);

    let choice = prompt(
        "Ваш ход:\n1 - Атаковать\n2 - Защищаться\n3 - Выпить зелье"
    );

    // Ход героя
    switch (choice) {

        case "1":
            attack(hero, enemy);
            break;

        case "2":
            hero.defense = true;
            console.log("Герой приготовился к защите!");
            break;

        case "3":

            if (!hero.potionUsed) {
                hero.health += 25;

                if (hero.health > 100) {
                    hero.health = 100;
                }

                hero.potionUsed = true;

                console.log(
                    `Герой выпил зелье и восстановил здоровье. Теперь HP: ${hero.health}`
                );
            } else {
                console.log("Зелье уже использовано!");
            }

            break;

        default:
            console.log("Неверный выбор. Герой пропускает ход.");
    }

    // Проверка после хода героя
    if (enemy.health <= 0) {
        console.log(`\nПобедил ${hero.name}!`);
        break;
    }

    // Ход врага
    console.log(`\nХод врага (${enemy.name})`);
    attack(enemy, hero);

    // Проверка после хода врага
    if (hero.health <= 0) {
        console.log(`\nПобедил ${enemy.name}!`);
        break;
    }
}

console.log("\nБой завершён!");
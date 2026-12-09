ServerEvents.tags('item', event => {
    event.add('theurgy:alchemical_sulfurs', 'kubejs:alchemical_sulfur_tungsten')
    event.add('theurgy:alchemical_sulfurs/rare', 'kubejs:alchemical_sulfur_tungsten')
    event.add('theurgy:alchemical_sulfurs/metals/rare', 'kubejs:alchemical_sulfur_tungsten')
    event.add('theurgy:alchemical_sulfurs_and_niters', 'kubejs:alchemical_sulfur_tungsten')
})

ServerEvents.recipes((event) => {
    event.recipes.theurgy.liquefaction(
        "3x kubejs:alchemical_sulfur_tungsten",
        '#c:raw_materials/tungsten',
        "0.02bx theurgy:sal_ammoniac",
        100
    )
    
    event.recipes.theurgy.liquefaction(
        "kubejs:alchemical_sulfur_tungsten",
        '#c:ingots/tungsten',
        "0.02bx theurgy:sal_ammoniac",
        100
    )
    
    event.recipes.theurgy.liquefaction(
        "5x kubejs:alchemical_sulfur_tungsten",
        '#c:ores/tungsten',
        "0.02bx theurgy:sal_ammoniac",
        100
    )
    
    event.recipes.theurgy.incubation(
        RecipeResult.of("e2s2:tungsten_ingot"),
        'theurgy:mercury_shard',
        'theurgy:alchemical_salt_mineral',
        'kubejs:alchemical_sulfur_tungsten',
        100
    )
})

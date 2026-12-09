StartupEvents.registry('item', (event) => {
    event.create('alchemical_sulfur_tungsten', 'theurgy:alchemical_sulfur')
        .sourceItem('e2s2:tungsten_ingot')
        .sourceName("Tungsten")
        .derivativeTier("rare")
        .sulfurType("metals")
})

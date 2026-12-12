ServerEvents.recipes(event => {
    const greg = event.recipes.gtceu;

    greg.primitive_chemical_reactor('caco3_to_quicklime')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            'gtceu:calcium_carbonate_dust'
        )
        .itemOutputs('gtceu:quicklime_dust')
        .outputFluids(
            Fluid.of('gtceu:carbon_dioxide', 1000),
        )
        .duration(600);

    greg.primitive_chemical_reactor('calcium_oxide_to_calcium_hydroxide')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            'gtceu:quicklime_dust'
        )
        .inputFluids(
            Fluid.of('minecraft:water', 1000),
        )
        .itemOutputs('gtceu:calcium_hydroxide_dust')
        .duration(600);

    greg.primitive_chemical_reactor('gypsum_to_calcium_sulfide')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            '2x gtceu:charcoal_dust',
            'gtceu:gypsum_dust'
        )
        .itemOutputs('gtceu:calcium_sulfide_dust')
        .outputFluids(
            Fluid.of('gtceu:carbon_dioxide', 2000),
        )
        .duration(600);

    greg.primitive_chemical_reactor('calcium_sulfide_to_calcium_hydroxide')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            'gtceu:calcium_sulfide_dust'
        )
        .inputFluids(
            Fluid.of('minecraft:water', 2000),
        )
        .itemOutputs('gtceu:calcium_hydroxide_dust')
        .outputFluids(
            Fluid.of('gtceu:hydrogen_sulfide', 1000),
        )
        .duration(600);

    greg.primitive_chemical_reactor('gypsum_calcium_sulfide_reduction')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            '3x gtceu:gypsum_dust',
            'gtceu:calcium_sulfide_dust'
        )
        .itemOutputs(
            '4x gtceu:quicklime_dust'
        )
        .outputFluids(
            Fluid.of('gtceu:sulfur_dioxide', 4000),
        )
        .duration(2400);

    greg.primitive_chemical_reactor('claus_process')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .inputFluids(
            Fluid.of('gtceu:hydrogen_sulfide', 2000),
            Fluid.of('gtceu:sulfur_dioxide', 1000)
        )
        .itemOutputs('3x gtceu:sulfur_dust')
        .outputFluids(
            Fluid.of('minecraft:water', 2000),
        )
        .duration(1200);

    greg.primitive_chemical_reactor('silver_oxide_decomposition')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .itemInputs(
            'gtceu:silver_oxide_dust'
        )
        .itemOutputs('2x gtceu:silver_dust')
        .outputFluids(
            Fluid.of('gtceu:oxygen', 1000)
        )
        .duration(600);

    greg.primitive_chemical_reactor('methanol_to_formaldehyde')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .notConsumable('gtceu:silver_dust')
        .inputFluids(
            Fluid.of('gtceu:methanol', 1000),
            Fluid.of('gtceu:oxygen', 1000)
        )
        .outputFluids(
            Fluid.of('gtceu:formaldehyde', 1000),
            Fluid.of('minecraft:water', 1000)
        )
        .duration(600);

    greg.primitive_chemical_reactor('bakelite_synthesis_ingot')
        .perTick(true)
        .inputFluids(Fluid.of('gtceu:steam', 16))
        .perTick(false)
        .notConsumable('gtceu:ingot_casting_mold')
        .inputFluids(
            Fluid.of('gtceu:phenol', 1000),
            Fluid.of('gtceu:formaldehyde', 1000)
        )
        .itemOutputs('7x gtceu:bakelite_ingot')
        .outputFluids(
            Fluid.of('minecraft:water', 1000)
        )
        .duration(2400);

    greg.alloy_smelter('bakelite_plate_via_alloy_smelter')
        .itemInputs(
            'gtceu:bakelite_ingot'
        )
        .notConsumable('gtceu:plate_casting_mold')
        .itemOutputs('gtceu:bakelite_plate')
        .duration(64)
        .EUt(GTValues.V[GTValues.ULV]);

    greg.alloy_smelter('resin_circuit_board')
        .itemInputs(
            'gtceu:wood_plate',
            '2x gtceu:bakelite_plate'
        )
        .itemOutputs('gtceu:resin_circuit_board')
        .duration(128)
        .EUt(GTValues.VH[GTValues.LV]);
        
});
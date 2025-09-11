import { useState, useCallback } from "react";
import type { CalculatedSupply, FamilyComposition } from "@/types/supply";
import type { CategoryRequirement } from "@/utils/calc-required-stock";

/**
 * 備蓄計算のロジックを管理するカスタムフック
 */
export function useSupplyCalculation() {
  const [calculationResults, setCalculationResults] = useState<
    CategoryRequirement[]
  >([]);
  const [currentFamilyComposition, setCurrentFamilyComposition] =
    useState<FamilyComposition>({
      adults: 2,
      children: 1,
      infants: 0,
      seniors: 0,
      dogs: 0,
      cats: 0,
    });
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const handleCalculationComplete = useCallback(
    (requirements: CategoryRequirement[]) => {
      setCalculationResults(requirements);
      setIsInitialized(true);
    },
    []
  );

  const handleFamilyCompositionChange = useCallback(
    (composition: FamilyComposition) => {
      setCurrentFamilyComposition(composition);
    },
    []
  );

  const convertToCalculatedSupplies = useCallback(
    (requirements: CategoryRequirement[]): CalculatedSupply[] => {
      return requirements.map((req) => ({
        category: req.jpCategory,
        item: req.jpCategory,
        baseAmount: 1,
        unit: req.unit,
        adultMultiplier: 1,
        childMultiplier: 1,
        infantMultiplier: 1,
        seniorMultiplier: 1,
        dogMultiplier: 1,
        catMultiplier: 1,
        description: `${req.jpCategory}の推奨備蓄量`,
        calculatedAmount: req.need,
      }));
    },
    []
  );

  const totalMembers =
    currentFamilyComposition.adults +
    currentFamilyComposition.children +
    currentFamilyComposition.infants +
    currentFamilyComposition.seniors +
    currentFamilyComposition.dogs +
    currentFamilyComposition.cats;

  const calculatedSupplies =
    totalMembers > 0 && calculationResults.length > 0
      ? convertToCalculatedSupplies(calculationResults)
      : [];

  return {
    currentFamilyComposition,
    calculatedSupplies,
    totalMembers,
    isInitialized,
    handleCalculationComplete,
    handleFamilyCompositionChange,
  };
}

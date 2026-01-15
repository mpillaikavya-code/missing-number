class MissingNumberService {
  constructor(strategy, validator) {
    this.strategy = strategy;
    this.validator = validator;
  }

  find(nums) {
    this.validator.validate(nums);
    return this.strategy.findMissing(nums);
  }
}

export default MissingNumberService;

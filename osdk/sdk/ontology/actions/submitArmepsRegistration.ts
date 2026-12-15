import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitArmepsRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    armepsSubmissionId: {
      displayName: 'ArmepsSubmissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractingAuthorityCode: {
      displayName: 'ContractingAuthorityCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isElectronicFiling: {
      displayName: 'IsElectronicFiling';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a procurement registration record and submits it to the ARMEPS electronic system for the associated operator entity.
   */
  export interface Params {
    readonly armepsSubmissionId: ActionParam.PrimitiveType<'string'>;

    readonly contractingAuthorityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isElectronicFiling?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a procurement registration record and submits it to the ARMEPS electronic system for the associated operator entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitArmepsRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitArmepsRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a procurement registration record and submits it to the ARMEPS electronic system for the associated operator entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} armepsSubmissionId
 * @param {ActionParam.PrimitiveType<"string">} [contractingAuthorityCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isElectronicFiling]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitArmepsRegistration extends ActionDefinition<submitArmepsRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitArmepsRegistration';
    description: 'Creates or updates a procurement registration record and submits it to the ARMEPS electronic system for the associated operator entity.';
    displayName: 'Submit ARMEPS Registration';
    modifiedEntities: {
      ProcurementRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: submitArmepsRegistration.ParamsDefinition;
    rid: 'ri.action.submit-armeps-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-armeps-registration';

    signatures: submitArmepsRegistration.Signatures;
  };
  apiName: 'submitArmepsRegistration';
  type: 'action';
  unsanitizedApiName: 'submit-armeps-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitArmepsRegistration: submitArmepsRegistration = {
  apiName: 'submitArmepsRegistration',
  type: 'action',
  unsanitizedApiName: 'submit-armeps-registration',
  osdkMetadata: $osdkMetadata,
};

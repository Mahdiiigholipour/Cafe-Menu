import { DefaultNamingStrategy } from "typeorm";
function snakeCase(value) {
    return value
        .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
        .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2")
        .toLowerCase();
}
export class SnakeCaseNamingStrategy extends DefaultNamingStrategy {
    tableName(targetName, userSpecifiedName) {
        return userSpecifiedName ?? snakeCase(targetName);
    }
    columnName(propertyName, customName, embeddedPrefixes) {
        if (customName)
            return customName;
        return snakeCase([...embeddedPrefixes, propertyName].join("_"));
    }
    joinColumnName(relationName, referencedColumnName) {
        return snakeCase(`${relationName}_${referencedColumnName}`);
    }
}

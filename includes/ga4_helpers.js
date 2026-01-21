
const ga4_helpers = {

  extractEventParam: (paramName, valueType) => {
    
    const valueField = {
      "string": "string_value",
      "int": "int_value",
      "float": "float_value",
      "double": "double_value"
    }[valueType] || "string_value";
    
    return `(SELECT value.${valueField} FROM UNNEST(event_params) WHERE key = '${paramName}')`;
  },
  
  extractUserProperty: (propName, valueType) => {
    const valueField = {
      "string": "string_value",
      "int": "int_value",
      "float": "float_value",
      "double": "double_value"
    }[valueType] || "string_value";
    
    return `(SELECT value.${valueField} FROM UNNEST(user_properties) WHERE key = '${propName}')`;
  },
  
  dateRangeFilter: (daysBack = "90") => {
    return `_TABLE_SUFFIX BETWEEN FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE(), INTERVAL ${daysBack} DAY)) AND FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY))`;
  },
  
  channelGrouping: (sourceCol = "source", mediumCol = "medium") => {
    return `
      CASE
        WHEN ${sourceCol} = '(direct)' AND ${mediumCol} IN ('(none)', '(not set)') THEN 'Direct'
        WHEN ${mediumCol} = 'organic' THEN 'Organic Search'
        WHEN ${mediumCol} IN ('cpc', 'ppc', 'paid') THEN 'Paid Search'
        WHEN ${mediumCol} IN ('display', 'banner', 'cpm') THEN 'Display'
        WHEN ${mediumCol} IN ('social', 'social-network', 'social-media') THEN 'Social'
        WHEN ${mediumCol} = 'email' THEN 'Email'
        WHEN ${mediumCol} = 'affiliate' THEN 'Affiliate'
        WHEN ${mediumCol} = 'referral' THEN 'Referral'
        ELSE 'Other'
      END
    `;
  },
  
  engagementScore: () => {
    return `
      (
        COUNTIF(event_name = 'page_view') * 1 +
        COUNTIF(event_name = 'scroll') * 2 +
        COUNTIF(event_name = 'click') * 2 +
        COUNTIF(event_name = 'view_item') * 3 +
        COUNTIF(event_name = 'add_to_cart') * 5 +
        COUNTIF(event_name = 'begin_checkout') * 8 +
        COUNTIF(event_name = 'purchase') * 20
      )
    `;
  },
  
  clusterNames: (centroidCol = "CENTROID_ID") => {
    return `
      CASE ${centroidCol}
        WHEN 1 THEN 'High-Value Engaged'
        WHEN 2 THEN 'Regular Buyers'
        WHEN 3 THEN 'Browsers'
        WHEN 4 THEN 'New Visitors'
        WHEN 5 THEN 'Inactive'
        ELSE 'Unknown'
      END
    `;
  }
};

module.exports = ga4_helpers;

// Specification Parser
class SpecParser {
    parse(spec) {
        const normalized = spec.toLowerCase().trim();
        
        return {
            features: this.extractFeatures(normalized),
            inputs: this.extractInputs(normalized),
            outputs: this.extractOutputs(normalized),
            logic: this.extractLogic(normalized),
            safetyCheck: this.checkSafety(normalized)
        };
    }

    extractFeatures(spec) {
        const features = [];
        const patterns = {
            fileIO: /\b(file|csv|json|txt|read|write|save|load)\b/,
            cli: /\b(command|argument|flag|option|cli|terminal)\b/,
            web: /\b(web|html|button|form|page|ui|interface)\b/,
            ml: /\b(predict|train|model|classifier|regression|machine learning|ml)\b/,
            dataProcessing: /\b(convert|transform|process|parse|filter)\b/
        };

        Object.entries(patterns).forEach(([feature, pattern]) => {
            if (pattern.test(spec)) features.push(feature);
        });

        return features;
    }

    extractInputs(spec) {
        const inputs = [];
        
        if (/\binput\s+(file|path|data)\b/.test(spec)) {
            inputs.push('input_file');
        }
        if (/\bcsv\b/.test(spec)) {
            inputs.push('csv_data');
        }
        if (/\b(argument|parameter|flag)\b/.test(spec)) {
            inputs.push('cli_args');
        }
        if (/\b(form|user input|text field)\b/.test(spec)) {
            inputs.push('user_input');
        }
        
        return inputs.length > 0 ? inputs : ['default_input'];
    }

    extractOutputs(spec) {
        const outputs = [];
        
        if (/\boutput\s+(file|path)\b/.test(spec)) {
            outputs.push('output_file');
        }
        if (/\b(json|csv|txt)\b.*output/.test(spec)) {
            outputs.push('formatted_output');
        }
        if (/\b(display|show|render|visualize)\b/.test(spec)) {
            outputs.push('visual_display');
        }
        if (/\b(prediction|result|score)\b/.test(spec)) {
            outputs.push('prediction_result');
        }
        
        return outputs.length > 0 ? outputs : ['standard_output'];
    }

    extractLogic(spec) {
        const logic = [];
        
        if (/\bconvert\b/.test(spec)) {
            logic.push('data_conversion');
        }
        if (/\bfilter\b/.test(spec)) {
            logic.push('filtering');
        }
        if (/\bsort\b/.test(spec)) {
            logic.push('sorting');
        }
        if (/\bvalidate\b/.test(spec)) {
            logic.push('validation');
        }
        if (/\bpredict|classify\b/.test(spec)) {
            logic.push('prediction');
        }
        
        return logic.length > 0 ? logic : ['basic_processing'];
    }

    checkSafety(spec) {
        const unsafe = [
            /\b(delete|remove|rm\s+-rf|format|destroy)\b/,
            /\b(system|exec|eval|subprocess)\b/,
            /\b(privilege|sudo|admin|root)\b/,
            /\b(password|credential|secret|token)\b/,
            /\b(database|sql|query)\b/
        ];

        for (const pattern of unsafe) {
            if (pattern.test(spec)) {
                return {
                    safe: false,
                    reason: 'Specification contains potentially unsafe operations'
                };
            }
        }

        return { safe: true };
    }
}
